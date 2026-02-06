import { useEffect } from 'react'
import { supabase } from '../lib/supabase'
import type { RealtimePostgresChangesPayload } from '@supabase/supabase-js'

interface UseRealtimeSubscriptionOptions {
    table: string
    event?: 'INSERT' | 'UPDATE' | 'DELETE' | '*'
    schema?: string
    onData: (payload: RealtimePostgresChangesPayload<any>) => void
}

export function useRealtimeSubscription(options: UseRealtimeSubscriptionOptions) {
    useEffect(() => {
        const channel = supabase
            .channel(`realtime-${options.table}-${options.event || '*'}`)
            .on(
                'postgres_changes',
                {
                    event: options.event || '*',
                    schema: options.schema || 'public',
                    table: options.table,
                },
                (payload) => {
                    options.onData(payload)
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [options.table, options.event, options.schema, options.onData])
}
