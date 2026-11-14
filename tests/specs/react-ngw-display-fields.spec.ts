import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { useNgwDisplayFieldsMapper } from '../../packages/react-ngw-map/src/hooks/useNgwDisplayFieldsMapper';

import type NgwConnector from '@nextgis/ngw-connector';
import type { Root } from 'react-dom/client';

function createDeferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((ok) => {
    resolve = ok;
  });
  return { promise, resolve };
}

function featureLayer(displayName: string, lookupId?: number) {
  return {
    feature_layer: {
      fields: [
        {
          id: 7,
          keyname: 'status',
          display_name: displayName,
          datatype: 'INTEGER',
          grid_visibility: true,
          label_field: false,
          lookup_table: lookupId === undefined ? null : { id: lookupId },
        },
      ],
    },
  };
}

function createConnector(load: (id: number) => Promise<unknown>) {
  const getResourceOrFail = vi.fn(load);
  const connector = { getResourceOrFail } as unknown as NgwConnector;
  return { connector, getResourceOrFail };
}

type HookOptions = Parameters<typeof useNgwDisplayFieldsMapper>[0];
type HookResult = ReturnType<typeof useNgwDisplayFieldsMapper>;

let latest: HookResult;

function Probe(options: HookOptions) {
  latest = useNgwDisplayFieldsMapper(options);
  return null;
}

describe('React NGW display fields mapper', () => {
  let root: Root | undefined;
  let container: HTMLDivElement;
  const environment = globalThis as typeof globalThis & {
    IS_REACT_ACT_ENVIRONMENT?: boolean;
  };
  let previousActEnvironment: boolean | undefined;

  beforeAll(() => {
    previousActEnvironment = environment.IS_REACT_ACT_ENVIRONMENT;
    environment.IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterAll(() => {
    if (previousActEnvironment === undefined) {
      delete environment.IS_REACT_ACT_ENVIRONMENT;
    } else {
      environment.IS_REACT_ACT_ENVIRONMENT = previousActEnvironment;
    }
  });

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    const current = root;
    root = undefined;
    if (current) {
      await act(async () => current.unmount());
    }
    container.remove();
  });

  async function render(options: HookOptions) {
    await act(async () => {
      root!.render(createElement(Probe, options));
    });
  }

  it('shows loading until the mapper is ready', async () => {
    const pending = createDeferred<unknown>();
    const { connector, getResourceOrFail } = createConnector(
      () => pending.promise,
    );

    await render({ connector, resourceId: 42 });
    expect(latest.toDisplayFields).toBeNull();
    expect(latest.isLoading).toBe(true);
    expect(latest.error).toBeNull();

    await act(async () => {
      pending.resolve(featureLayer('Status'));
    });

    expect(latest.toDisplayFields?.({ status: 7 })[0]).toMatchObject({
      id: 7,
      keyname: 'status',
      displayName: 'Status',
      rawValue: 7,
      value: 7,
    });
    expect(latest.isLoading).toBe(false);
    expect(latest.error).toBeNull();
    expect(getResourceOrFail).toHaveBeenCalledWith(42, { cache: true });
  });

  it('resolves lookup labels and keeps the same mapper on rerender', async () => {
    const resources: Record<number, unknown> = {
      42: featureLayer('Status', 100),
      100: { lookup_table: { items: { '2': 'In progress' } } },
    };
    const { connector, getResourceOrFail } = createConnector(
      async (id) => resources[id],
    );

    await render({ connector, resourceId: 42 });
    expect(latest.toDisplayFields?.({ status: 2 })[0]).toMatchObject({
      id: 7,
      rawValue: 2,
      value: 'In progress',
      lookupTableId: 100,
    });
    const mapper = latest.toDisplayFields;

    await render({ connector, resourceId: 42 });
    expect(latest.toDisplayFields).toBe(mapper);
    expect(getResourceOrFail).toHaveBeenCalledTimes(2);
  });

  it('exposes loading errors without an unhandled rejection', async () => {
    const failure = new Error('Loading failed');
    const { connector } = createConnector(async () => {
      throw failure;
    });

    await render({ connector, resourceId: 42 });
    expect(latest.toDisplayFields).toBeNull();
    expect(latest.isLoading).toBe(false);
    expect(latest.error).toBe(failure);
  });

  it('ignores late results after changing the resource ID', async () => {
    const first = createDeferred<unknown>();
    const second = createDeferred<unknown>();
    const { connector } = createConnector((id) =>
      id === 42 ? first.promise : second.promise,
    );

    await render({ connector, resourceId: 42 });
    await render({ connector, resourceId: 43 });
    expect(latest.isLoading).toBe(true);
    expect(latest.toDisplayFields).toBeNull();

    await act(async () => {
      second.resolve(featureLayer('New title'));
    });
    expect(latest.toDisplayFields?.({ status: 2 })[0].displayName).toBe(
      'New title',
    );

    await act(async () => {
      first.resolve(featureLayer('Old title'));
    });
    expect(latest.toDisplayFields?.({ status: 2 })[0].displayName).toBe(
      'New title',
    );
  });

  it('clears previous results immediately when changing connectors', async () => {
    const first = createConnector(async () => featureLayer('First'));
    const pending = createDeferred<unknown>();
    const second = createConnector(() => pending.promise);

    await render({ connector: first.connector, resourceId: 42 });
    expect(latest.toDisplayFields?.({ status: 1 })[0].displayName).toBe(
      'First',
    );

    await render({ connector: second.connector, resourceId: 42 });
    expect(latest.toDisplayFields).toBeNull();
    expect(latest.isLoading).toBe(true);

    await act(async () => {
      pending.resolve(featureLayer('Second'));
    });
    expect(latest.toDisplayFields?.({ status: 1 })[0].displayName).toBe(
      'Second',
    );
  });

  it('does not commit a pending result after unmount', async () => {
    const pending = createDeferred<unknown>();
    const { connector } = createConnector(() => pending.promise);

    await render({ connector, resourceId: 42 });
    const current = root!;
    root = undefined;
    await act(async () => current.unmount());
    await act(async () => {
      pending.resolve(featureLayer('Late title'));
    });

    expect(latest.toDisplayFields).toBeNull();
  });

  it('derives displayFields and supports setFields without refetching', async () => {
    const resources: Record<number, unknown> = {
      42: featureLayer('Status', 100),
      100: {
        lookup_table: { items: { '2': 'In progress', '3': 'Completed' } },
      },
    };
    const { connector, getResourceOrFail } = createConnector(
      async (id) => resources[id],
    );

    await render({ connector, resourceId: 42, fields: { status: 2 } });
    expect(latest.displayFields?.[0]).toMatchObject({
      id: 7,
      rawValue: 2,
      value: 'In progress',
    });

    await act(async () => latest.setFields({ status: 3 }));
    expect(latest.displayFields?.[0]).toMatchObject({
      id: 7,
      rawValue: 3,
      value: 'Completed',
    });

    await act(async () =>
      latest.setFields((previous) => ({ ...previous, status: 2 })),
    );
    expect(latest.displayFields?.[0]).toMatchObject({
      id: 7,
      rawValue: 2,
      value: 'In progress',
    });
    expect(getResourceOrFail).toHaveBeenCalledTimes(2);
  });

  it('replaces local fields when the parent provides new fields', async () => {
    const { connector } = createConnector(async () => featureLayer('Status'));
    const initial = { status: 1 };
    const updated = { status: 2 };

    await render({ connector, resourceId: 42, fields: initial });
    await act(async () => latest.setFields({ status: 3 }));
    expect(latest.displayFields?.[0].rawValue).toBe(3);

    await render({ connector, resourceId: 42, fields: updated });
    expect(latest.displayFields?.[0].rawValue).toBe(2);
  });

  it('prepares table rows with stable field identifiers using a single mapper', async () => {
    const resources: Record<number, unknown> = {
      42: featureLayer('Status', 100),
      100: { lookup_table: { items: { '1': 'New', '2': 'In progress' } } },
    };
    const { connector, getResourceOrFail } = createConnector(
      async (id) => resources[id],
    );
    const features = [
      { id: 1, fields: { status: 1 } },
      { id: 2, fields: { status: 2 } },
    ];

    await render({ connector, resourceId: 42 });
    expect(latest.displayFields).toBeNull();
    const toDisplayFields = latest.toDisplayFields!;
    const rows = features.map((feature) => ({
      ...feature,
      displayFields: toDisplayFields(feature.fields),
    }));

    expect(
      rows.map(({ id, displayFields }) => ({
        id,
        fields: displayFields.map(({ id, keyname, rawValue, value }) => ({
          id,
          keyname,
          rawValue,
          value,
        })),
      })),
    ).toEqual([
      {
        id: 1,
        fields: [{ id: 7, keyname: 'status', rawValue: 1, value: 'New' }],
      },
      {
        id: 2,
        fields: [
          { id: 7, keyname: 'status', rawValue: 2, value: 'In progress' },
        ],
      },
    ]);
    expect(getResourceOrFail).toHaveBeenCalledTimes(2);
  });

  it('clears an override when the resource ID changes', async () => {
    const { connector } = createConnector(async (id) =>
      featureLayer(id === 42 ? 'Old' : 'New'),
    );
    const fields = { status: 1 };

    await render({ connector, resourceId: 42, fields });
    await act(async () => latest.setFields({ status: 3 }));
    expect(latest.displayFields?.[0]).toMatchObject({
      displayName: 'Old',
      rawValue: 3,
    });

    await render({ connector, resourceId: 43, fields });
    expect(latest.displayFields?.[0]).toMatchObject({
      displayName: 'New',
      rawValue: 1,
    });
  });

  it('accepts fields later through setFields and handles null', async () => {
    const { connector } = createConnector(async () => featureLayer('Status'));

    await render({ connector, resourceId: 42 });
    expect(latest.displayFields).toBeNull();

    await act(async () => latest.setFields({ status: 0 }));
    expect(latest.displayFields?.[0]).toMatchObject({
      id: 7,
      rawValue: 0,
      value: 0,
    });

    await act(async () => latest.setFields(null));
    expect(latest.displayFields).toBeNull();
  });
});
