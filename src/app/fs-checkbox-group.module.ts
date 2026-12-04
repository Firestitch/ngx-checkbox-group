import { NgModule } from '@angular/core';

import { FsCheckboxComponent } from './components/checkbox/checkbox.component';
import { FsCheckboxContentComponent } from './components/checkbox-content/checkbox-content.component';
import { FsCheckboxGroupComponent } from './components/checkbox-group/checkbox-group.component';
import { FsCheckboxHintComponent } from './components/checkbox-hint/checkbox-hint.component';
import { FsCheckboxesComponent } from './components/checkboxes/checkboxes.component';


@NgModule({
  imports: [
    FsCheckboxGroupComponent,
    FsCheckboxComponent,
    FsCheckboxHintComponent,
    FsCheckboxContentComponent,
    FsCheckboxesComponent,
  ],
  exports: [
    FsCheckboxGroupComponent,
    FsCheckboxComponent,
    FsCheckboxHintComponent,
    FsCheckboxContentComponent,
    FsCheckboxesComponent,
  ],
})
export class FsCheckboxGroupModule {}
