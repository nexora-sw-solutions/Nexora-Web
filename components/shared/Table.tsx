"use client";

import React from 'react';
import { cn } from '@/utilities/cn';
import { EmptyState } from '@/components/shared/EmptyState';

interface Column<T> {
    header: string;
    key: keyof T | string;
    render?: (item: T) => React.ReactNode;
    className?: string;
}

interface TableProps<T> {
    columns: Column<T>[];
    data: T[];
    emptyMessage?: string;
    className?: string;
    rowClassName?: string;
    onRowClick?: (item: T) => void;
}

export function Table<T>({
    columns,
    data,
    emptyMessage = "No records found",
    className,
    rowClassName,
    onRowClick
}: TableProps<T>) {
    if (data.length === 0) {
        return (
            <div className="py-12 border border-white/10 rounded-[24px] bg-white/[0.01] light:bg-black/[0.01] light:border-black/5">
                <EmptyState title="No Data" description={emptyMessage} />
            </div>
        );
    }

    return (
        <div className={cn("w-full overflow-x-auto rounded-[24px] border border-white/10 light:border-black/5", className)}>
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-white/10 bg-white/[0.02] light:bg-black/[0.02] light:border-black/5">
                        {columns.map((column, index) => (
                            <th
                                key={index}
                                className={cn(
                                    "px-6 py-4 text-xs font-bold uppercase tracking-widest text-white/50 light:text-black/50",
                                    column.className
                                )}
                            >
                                {column.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5 light:divide-black/5">
                    {data.map((item, rowIndex) => (
                        <tr
                            key={rowIndex}
                            onClick={() => onRowClick && onRowClick(item)}
                            className={cn(
                                "hover:bg-white/[0.01] light:hover:bg-black/[0.01] transition-colors",
                                onRowClick ? "cursor-pointer" : "",
                                rowClassName
                            )}
                        >
                            {columns.map((column, colIndex) => {
                                const itemObj = item as unknown as Record<string, unknown>;
                                const val = itemObj && typeof itemObj === 'object' && (column.key as string) in itemObj 
                                    ? itemObj[column.key as string] 
                                    : null;
                                return (
                                    <td
                                        key={colIndex}
                                        className={cn(
                                            "px-6 py-4 text-sm font-medium text-white light:text-black",
                                            column.className
                                        )}
                                    >
                                        {column.render ? column.render(item) : String(val ?? '')}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
