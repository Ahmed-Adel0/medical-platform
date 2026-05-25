import { supabaseBrowser } from '@/lib/api/client';

export async function fetchDepartments() {
    const { data, error } = await supabaseBrowser
        .from('departments')
        .select('*');

    if (error) {
        console.error("Error fetching departments:", error.message);
        return [];
    }

    return data || [];
}

export async function fetchDepartmentById(id: string) {
    const { data, error } = await supabaseBrowser
        .from('departments')
        .select('name')
        .eq('id', id)
        .single();

    if (error) {
        console.error("Error fetching department:", error.message);
        return null;
    }

    return data;
}