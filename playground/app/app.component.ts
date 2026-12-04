import { ChangeDetectionStrategy, Component } from '@angular/core';

import { environment } from '../environments/environment';
import { FsExampleModule } from '@firestitch/example';
import { BasicComponent } from './components/basic/basic.component';
import { DisabledComponent } from './components/disabled/disabled.component';
import { GroupComponent } from './components/group/group.component';
import { HorizontalComponent } from './components/horizontal/horizontal.component';
import { NestedComponent } from './components/nested/nested.component';
import { ToggleComponent } from './components/toggle/toggle.component';
import { VerticalComponent } from './components/vertical/vertical.component';


@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        FsExampleModule,
        BasicComponent,
        NestedComponent,
        ToggleComponent,
        DisabledComponent,
        GroupComponent,
        HorizontalComponent,
        VerticalComponent,
    ],
})
export class AppComponent {
  public config = environment;
}
