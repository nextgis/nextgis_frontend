import { createNgwDisplayFieldsMapper } from '@nextgis/ngw-kit';
import { useCallback, useEffect, useMemo, useState } from 'react';

import type NgwConnector from '@nextgis/ngw-connector';
import type {
  NgwDisplayFields,
  NgwDisplayFieldsMapper,
} from '@nextgis/ngw-kit';
import type { Dispatch, SetStateAction } from 'react';

export type NgwRawFields = Record<string, unknown>;

export interface UseNgwDisplayFieldsMapperOptions {
  fields?: NgwRawFields | null;
  connector: NgwConnector;
  resourceId: number;
}

export interface UseNgwDisplayFieldsMapperResult {
  error: Error | null;
  isLoading: boolean;
  displayFields: NgwDisplayFields | null;
  toDisplayFields: NgwDisplayFieldsMapper | null;
  setFields: Dispatch<SetStateAction<NgwRawFields | null>>;
}

interface MapperState {
  error: Error | null;
  connector: NgwConnector;
  resourceId: number;
  mapper: NgwDisplayFieldsMapper | null;
}

interface FieldsOverride {
  value: NgwRawFields | null;
  source: NgwRawFields | null;
  connector: NgwConnector;
  resourceId: number;
}

export function useNgwDisplayFieldsMapper({
  fields,
  connector,
  resourceId,
}: UseNgwDisplayFieldsMapperOptions): UseNgwDisplayFieldsMapperResult {
  const inputFields = fields ?? null;
  const [override, setOverride] = useState<FieldsOverride | null>(null);
  const isCurrentOverride =
    override?.connector === connector &&
    override.resourceId === resourceId &&
    override.source === inputFields;
  const currentFields = isCurrentOverride ? override.value : inputFields;

  const setFields = useCallback<Dispatch<SetStateAction<NgwRawFields | null>>>(
    (next) => {
      setOverride((previous) => {
        const current =
          previous?.connector === connector &&
          previous.resourceId === resourceId &&
          previous.source === inputFields
            ? previous.value
            : inputFields;
        return {
          connector,
          resourceId,
          source: inputFields,
          value: typeof next === 'function' ? next(current) : next,
        };
      });
    },
    [connector, resourceId, inputFields],
  );

  const [state, setState] = useState<MapperState>({
    error: null,
    mapper: null,
    connector,
    resourceId,
  });

  useEffect(() => {
    let active = true;
    setState({ connector, resourceId, mapper: null, error: null });

    createNgwDisplayFieldsMapper(connector, resourceId).then(
      (mapper) => {
        if (active) {
          setState({ connector, resourceId, mapper, error: null });
        }
      },
      (cause: unknown) => {
        if (active) {
          const error =
            cause instanceof Error ? cause : new Error(String(cause));
          setState({ connector, resourceId, mapper: null, error });
        }
      },
    );

    return () => {
      active = false;
    };
  }, [connector, resourceId]);

  const isCurrent =
    state.connector === connector && state.resourceId === resourceId;
  const toDisplayFields = isCurrent ? state.mapper : null;
  const error = isCurrent ? state.error : null;
  const displayFields = useMemo(
    () =>
      toDisplayFields !== null && currentFields !== null
        ? toDisplayFields(currentFields)
        : null,
    [toDisplayFields, currentFields],
  );

  return {
    error,
    isLoading: toDisplayFields === null && error === null,
    displayFields,
    toDisplayFields,
    setFields,
  };
}
