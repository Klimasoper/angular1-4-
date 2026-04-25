import { Component } from '@angular/core';
import { InputComponent } from './components/input/input.component';
import { ButtonComponent } from './components/button/button.component';
interface FormData {
  name: string;
  phone: string;
  email: string;
  date: string;
}
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [InputComponent, ButtonComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  formData: FormData = {
    name: '',
    phone: '',
    email: '',
    date: '',
  };
  handleSubmit(event: Event): void {
    event.preventDefault();
    console.log(this.formData);
  }
}