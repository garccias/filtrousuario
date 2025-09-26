import { Component } from '@angular/core';
import { Tags } from '../tags/tags';
import { DividerModule } from 'primeng/divider';
import { RouterOutlet } from '@angular/router';
import { CheckboxModule } from 'primeng/checkbox';
import { Dialog } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';



@Component({
  selector: 'app-details-tags',
  imports: [DialogModule, ButtonModule, InputTextModule],
  templateUrl: './details-tags.html',
  styleUrls: ['./details-tags.scss'],
  standalone: true,

})
export class DetailsTags {

  visible: boolean = false;

    showDialog() {
        this.visible = true;
    }
}


