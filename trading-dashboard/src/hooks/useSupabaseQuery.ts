import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useFilter } from '../contexts/FilterContext'

interface UseSupabaseQueryOptions {
    table: string
    select?: string
    limit?: number
    orderField?: string
    ascending?: boolean
}

export function useSupabaseQuery<T>(options: UseSupabaseQueryOptions) {
    const [data, setData] = useState<T[] | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<Error | null>(null)
    const filterContext = useFilter()
    // The context provides individual fields, let's map them for backward compatibility if needed
    // or update the logic to use individual fields.
    const { symbolFilter, dateRange } = filterContext

    const fetchData = async () => {
        try {
            setLoading(true)
            let query = supabase.from(options.table).select(options.select || '*')

            // Apply Filters
            if (symbolFilter !== 'ALL') {
                query = query.eq('symbol', symbolFilter)
            }
            // Date range logic needs to be updated based on the string format in FilterContext
            // For now, let's assume it's just a placeholder or needs expansion.

            // Sorting & Limit
            if (options.orderField) {
                query = query.order(options.orderField, { ascending: options.ascending ?? false })
            }
            if (options.limit) {
                query = query.limit(options.limit)
            }

            const { data: result, error: queryError } = await query

            if (queryError) throw queryError
            setData(result as T[])
        } catch (err) {
            setError(err as Error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [symbolFilter, dateRange, options.table, options.limit, options.orderField, options.ascending])

    return { data, loading, error, refetch: fetchData }
}
