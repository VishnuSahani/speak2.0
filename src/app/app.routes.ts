import { Routes } from '@angular/router';
import { PhillipsPlatform } from './pillips/phillips-platform/phillips-platform';
import { IpoDashboard } from './pillips/ipo-dashboard/ipo-dashboard';
import { IpoOrderEntry } from './pillips/ipo-order-entry/ipo-order-entry';

export const routes: Routes = [
    // {
    //     path: "",
    //     redirectTo: "/phillips"

    // },
    {
        path: "",
        component: PhillipsPlatform,
        children: [
            {
                path: "",
                component: IpoDashboard
            },
            {
                path: "ipo",
                component: IpoDashboard
            },
            {
                path: "ipo/order",
                component: IpoOrderEntry
            },
            {
                path: "OFS",
                loadComponent: () => import('./pillips/ofs-dashboard/ofs-dashboard').then(m => m.OfsDashboard)

            }
        ]
    }
];
