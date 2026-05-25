import { PatientUser } from '@/lib/schema/users/user.schema';
import { cn } from '@/lib/utils';

interface DataTableProps<T> {
  columns: {
    key: string;
    label: string;
    render?: (row: T) => React.ReactNode;
    className?: string;
  }[];
  data: T[];
  keyExtractor: (row: T) => string;
  emptyMessage?: string;
  className?: string;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  emptyMessage = 'No data found.',
  className,
}: DataTableProps<T>) {
  return (
    <div
      className={cn(
        'border-border bg-card overflow-hidden rounded-xl border',
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-border bg-muted/50 border-b">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'text-muted-foreground min-w-0 px-4 py-3 text-left text-xs font-semibold tracking-wider whitespace-normal uppercase',
                    col.className,
                  )}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-muted-foreground px-4 py-12 text-center text-sm"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  id={keyExtractor(row)}
                  key={keyExtractor(row)}
                  className="border-border hover:bg-muted/40 border-b transition-colors last:border-0"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={cn(
                        'text-foreground min-w-0 px-4 py-3 break-words whitespace-normal',
                        col.className,
                      )}
                    >
                      {col.render
                        ? col.render(row)
                        : String(
                          (row as Record<string, unknown>)[col.key] ?? '',
                        )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
