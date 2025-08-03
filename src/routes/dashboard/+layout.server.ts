import {auth} from '$lib/auth'
import { redirect } from '@sveltejs/kit';


export async function load({request}) {
    const session = await auth.api.getSession(request);
    if (!session) {
        throw redirect(302, '/login');
    }
    return { props: { session } };
}