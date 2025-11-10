import {Component} from '@angular/core';
import {DummyTrafficData} from "./data/DummyTrafficData";

@Component({
    selector: 'app-traffic',
    imports: [],
    templateUrl: './traffic.html',
    styleUrl: './traffic.css'
})
export class TrafficComponent {
    dummyTrafficData = DummyTrafficData;
    maxTraffic = Math.max(...this.dummyTrafficData.map((data) => data.value));
}
