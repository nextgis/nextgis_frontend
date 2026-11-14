import type NgwConnector from '@nextgis/ngw-connector';
import type { FeatureLayerFieldRead } from '@nextgisweb/feature-layer/type/api';

export interface NgwDisplayField {
  id: number;
  value: unknown;
  keyname: string;
  rawValue: unknown;
  datatype: FeatureLayerFieldRead['datatype'];
  labelField: boolean;
  displayName: string;
  lookupTableId: number | null;
  gridVisibility: boolean;
}

export type NgwDisplayFields = NgwDisplayField[];

export type NgwDisplayFieldsMapper = (
  values: Record<string, unknown>,
) => NgwDisplayFields;

export async function createNgwDisplayFieldsMapper(
  connector: NgwConnector,
  resourceId: number,
): Promise<NgwDisplayFieldsMapper> {
  const resource = await connector.getResourceOrFail(resourceId, {
    cache: true,
  });
  const fields = resource.feature_layer?.fields;
  if (!fields) {
    throw new Error(`Resource ${resourceId} is not a feature layer`);
  }

  const lookupIds = new Set<number>();
  for (const field of fields) {
    if (field.lookup_table) {
      lookupIds.add(field.lookup_table.id);
    }
  }

  const lookups = new Map<number, Record<string, string>>(
    await Promise.all(
      [...lookupIds].map(
        async (id): Promise<[number, Record<string, string>]> => {
          const item = await connector.getResourceOrFail(id, { cache: true });
          const items = item.lookup_table?.items;
          if (!items) {
            throw new Error(`Resource ${id} is not a lookup table`);
          }
          return [id, items];
        },
      ),
    ),
  );

  return (values) => {
    const displayFields: NgwDisplayFields = [];

    for (const field of fields) {
      if (!Object.prototype.hasOwnProperty.call(values, field.keyname)) {
        continue;
      }

      const rawValue = values[field.keyname];
      let value = rawValue;
      const lookupTableId = field.lookup_table?.id ?? null;
      const lookup =
        lookupTableId !== null ? lookups.get(lookupTableId) : undefined;

      if (
        lookup &&
        rawValue !== null &&
        rawValue !== undefined &&
        (typeof rawValue === 'string' ||
          typeof rawValue === 'number' ||
          typeof rawValue === 'boolean')
      ) {
        const key = String(rawValue);
        if (Object.prototype.hasOwnProperty.call(lookup, key)) {
          value = lookup[key];
        }
      }

      displayFields.push({
        id: field.id,
        value,
        keyname: field.keyname,
        rawValue,
        datatype: field.datatype,
        labelField: field.label_field,
        displayName: field.display_name || field.keyname,
        lookupTableId,
        gridVisibility: field.grid_visibility,
      });
    }

    return displayFields;
  };
}
