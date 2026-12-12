import { getSiteServices } from '@/lib/services/site/services';
import { SERVICES_DATA } from '@/app/(site)/services/data';
import { WhatWeBuildClient } from './WhatWeBuildClient';

export async function WhatWeBuild() {
    const apiServices = await getSiteServices();
    const servicesList = (apiServices.length > 0 ? apiServices : SERVICES_DATA).slice(0, 6);

    return <WhatWeBuildClient services={servicesList} />;
}
