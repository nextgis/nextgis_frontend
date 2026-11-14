import { describe, expect, it, vi } from 'vitest';

import { createNgwDisplayFieldsMapper } from '../../packages/ngw-kit/src/utils/createNgwDisplayFieldsMapper';

import type NgwConnector from '@nextgis/ngw-connector';

type FieldOverrides = Record<string, unknown>;

function field(
  id: number,
  keyname: string,
  displayName: string,
  lookupId?: number,
  overrides: FieldOverrides = {},
) {
  return {
    id,
    keyname,
    display_name: displayName,
    datatype: 'STRING',
    grid_visibility: true,
    label_field: false,
    lookup_table: lookupId === undefined ? null : { id: lookupId },
    ...overrides,
  };
}

function fixture(resources: Record<number, unknown>) {
  const getResourceOrFail = vi.fn(async (id: number) => {
    const resource = resources[id];
    if (!resource) {
      throw new Error(`Resource ${id} not found`);
    }
    return resource;
  });
  const connector = { getResourceOrFail } as unknown as NgwConnector;
  return { connector, getResourceOrFail };
}

describe('NGW display fields mapper', () => {
  it('returns field identifiers, aliases and original and resolved values', async () => {
    const { connector, getResourceOrFail } = fixture({
      42: {
        feature_layer: {
          fields: [
            field(10, 'name', 'Name', undefined, { label_field: true }),
            field(11, 'status', 'Status', 100, { datatype: 'INTEGER' }),
            field(12, 'area', 'Area', undefined, { datatype: 'REAL' }),
          ],
        },
      },
      100: { lookup_table: { items: { '1': 'Planned', '2': 'In progress' } } },
    });

    const mapFields = await createNgwDisplayFieldsMapper(connector, 42);
    const source = { name: 'Site #5', status: 2, area: 125.5 };

    expect(mapFields(source)).toEqual([
      {
        id: 10,
        keyname: 'name',
        displayName: 'Name',
        datatype: 'STRING',
        gridVisibility: true,
        labelField: true,
        lookupTableId: null,
        rawValue: 'Site #5',
        value: 'Site #5',
      },
      {
        id: 11,
        keyname: 'status',
        displayName: 'Status',
        datatype: 'INTEGER',
        gridVisibility: true,
        labelField: false,
        lookupTableId: 100,
        rawValue: 2,
        value: 'In progress',
      },
      {
        id: 12,
        keyname: 'area',
        displayName: 'Area',
        datatype: 'REAL',
        gridVisibility: true,
        labelField: false,
        lookupTableId: null,
        rawValue: 125.5,
        value: 125.5,
      },
    ]);
    expect(source).toEqual({ name: 'Site #5', status: 2, area: 125.5 });
    expect(getResourceOrFail).toHaveBeenCalledWith(42, { cache: true });
    expect(getResourceOrFail).toHaveBeenCalledWith(100, { cache: true });
    expect(getResourceOrFail).toHaveBeenCalledTimes(2);
  });

  it('loads shared lookup tables once and reuses them for multiple features', async () => {
    const { connector, getResourceOrFail } = fixture({
      42: {
        feature_layer: {
          fields: [
            field(1, 'first', 'First', 100),
            field(2, 'second', 'Second', 100),
          ],
        },
      },
      100: { lookup_table: { items: { '0': 'No', false: 'Disabled' } } },
    });

    const mapFields = await createNgwDisplayFieldsMapper(connector, 42);
    expect(
      mapFields({ first: 0, second: false }).map(({ id, rawValue, value }) => ({
        id,
        rawValue,
        value,
      })),
    ).toEqual([
      { id: 1, rawValue: 0, value: 'No' },
      { id: 2, rawValue: false, value: 'Disabled' },
    ]);
    expect(
      mapFields({ first: false, second: 0 }).map(({ value }) => value),
    ).toEqual(['Disabled', 'No']);
    expect(getResourceOrFail).toHaveBeenCalledTimes(2);
  });

  it('preserves null, undefined and unknown lookup values', async () => {
    const { connector } = fixture({
      42: { feature_layer: { fields: [field(1, 'status', 'Status', 100)] } },
      100: { lookup_table: { items: { '1': 'One' } } },
    });
    const mapFields = await createNgwDisplayFieldsMapper(connector, 42);

    for (const rawValue of [null, undefined, 0, 2, 'toString']) {
      expect(mapFields({ status: rawValue })[0]).toMatchObject({
        rawValue,
        value: rawValue,
      });
    }
  });

  it('omits missing fields, ignores unknown properties and keeps schema order', async () => {
    const { connector } = fixture({
      42: {
        feature_layer: {
          fields: [
            field(1, 'first', 'First'),
            field(2, 'second', ''),
            field(3, 'hidden', 'Hidden', undefined, { grid_visibility: false }),
          ],
        },
      },
    });

    const mapFields = await createNgwDisplayFieldsMapper(connector, 42);
    expect(
      mapFields({ hidden: false, second: 0, extra: 'ignored', first: '' }).map(
        ({ id, keyname, displayName, gridVisibility, rawValue, value }) => ({
          id,
          keyname,
          displayName,
          gridVisibility,
          rawValue,
          value,
        }),
      ),
    ).toEqual([
      {
        id: 1,
        keyname: 'first',
        displayName: 'First',
        gridVisibility: true,
        rawValue: '',
        value: '',
      },
      {
        id: 2,
        keyname: 'second',
        displayName: 'second',
        gridVisibility: true,
        rawValue: 0,
        value: 0,
      },
      {
        id: 3,
        keyname: 'hidden',
        displayName: 'Hidden',
        gridVisibility: false,
        rawValue: false,
        value: false,
      },
    ]);
    expect(mapFields({ extra: 'ignored' })).toEqual([]);
  });

  it('retains unique IDs and keynames even when aliases are duplicated', async () => {
    const { connector } = fixture({
      42: {
        feature_layer: {
          fields: [
            field(10, 'name', 'Same'),
            field(11, 'title', 'Same'),
            field(12, 'safe', '__proto__'),
          ],
        },
      },
    });

    const mapFields = await createNgwDisplayFieldsMapper(connector, 42);
    expect(
      mapFields({ name: 1, title: 2, safe: 3 }).map(
        ({ id, keyname, displayName, value }) => ({
          id,
          keyname,
          displayName,
          value,
        }),
      ),
    ).toEqual([
      { id: 10, keyname: 'name', displayName: 'Same', value: 1 },
      { id: 11, keyname: 'title', displayName: 'Same', value: 2 },
      { id: 12, keyname: 'safe', displayName: '__proto__', value: 3 },
    ]);
  });

  it('keeps original object and raw values unchanged between calls', async () => {
    const { connector } = fixture({
      42: { feature_layer: { fields: [field(5, 'status', 'Status', 100)] } },
      100: { lookup_table: { items: { '1': 'Planned', '2': 'In progress' } } },
    });
    const mapFields = await createNgwDisplayFieldsMapper(connector, 42);
    const source = { status: 1 };
    const first = mapFields(source);
    const second = mapFields({ status: 2 });

    expect(first[0]).toMatchObject({ rawValue: 1, value: 'Planned' });
    expect(second[0]).toMatchObject({ rawValue: 2, value: 'In progress' });
    expect(first).not.toBe(second);
    expect(source).toEqual({ status: 1 });
  });

  it('rejects resources that are not feature layers', async () => {
    const { connector } = fixture({ 42: { resource: { id: 42 } } });
    await expect(createNgwDisplayFieldsMapper(connector, 42)).rejects.toThrow(
      'Resource 42 is not a feature layer',
    );
  });

  it('rejects resources referenced as lookup tables that are not lookup tables', async () => {
    const { connector } = fixture({
      42: { feature_layer: { fields: [field(1, 'status', 'Status', 100)] } },
      100: { resource: { id: 100 } },
    });
    await expect(createNgwDisplayFieldsMapper(connector, 42)).rejects.toThrow(
      'Resource 100 is not a lookup table',
    );
  });
});
