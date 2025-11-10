import {Component} from '@angular/core';
import {HeaderComponent} from "./deep-drive/header/header";
import {ServerStatusComponent} from "./deep-drive/dashboard/server-status/server-status";
import {TrafficComponent} from "./deep-drive/dashboard/traffic/traffic";
import {TicketsComponent} from "./deep-drive/dashboard/tickets/tickets";
import {DashboardItemComponent} from "./deep-drive/dashboard/dashboard-item/dashboard-item";

@Component({
  selector: 'app-root',
    imports: [
        HeaderComponent,
        ServerStatusComponent,
        TrafficComponent,
        TicketsComponent,
        DashboardItemComponent
    ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {


}
