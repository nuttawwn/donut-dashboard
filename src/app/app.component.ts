import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppDonutDetailComponent } from './app-donut-detail/app-donut-detail.component';
import { AppListComponent } from './app-list/app-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,AppDonutDetailComponent,AppListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'donut-dashboard';
}
