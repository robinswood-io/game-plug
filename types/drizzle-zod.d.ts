import type { Column, Table } from 'drizzle-orm';
import type { z } from 'zod';

type MapColumnToZod<TCol extends Column> =
  TCol['_']['notNull'] extends true
    ? z.ZodType<TCol['_']['data']>
    : z.ZodOptional<z.ZodNullable<z.ZodType<TCol['_']['data']>>>;

type TableInsertShape<TTable extends Table> = {
  [K in keyof TTable['_']['columns']]: TTable['_']['columns'][K] extends Column
    ? TTable['_']['columns'][K]['_']['hasDefault'] extends true
      ? z.ZodOptional<MapColumnToZod<TTable['_']['columns'][K]>>
      : MapColumnToZod<TTable['_']['columns'][K]>
    : z.ZodType<unknown>;
};

export function createInsertSchema<TTable extends Table>(
  table: TTable,
  refine?: Partial<Record<keyof TTable['_']['columns'], z.ZodType | ((schema: z.ZodType) => z.ZodType)>>,
): z.ZodObject<TableInsertShape<TTable>>;

export function createSelectSchema<TTable extends Table>(
  table: TTable,
): z.ZodObject<TableInsertShape<TTable>>;
