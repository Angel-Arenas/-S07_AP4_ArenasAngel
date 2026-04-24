import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css'],
  standalone: false
})
export class ContactFormComponent {
  formData = {
    name: '',
    email: '',
    plan: '',
    message: ''
  };

  plans = ['Netflix', 'Disney+', 'HBO Max', 'Spotify', 'Prime Video', 'Otro'];
  submitted = false;

  onSubmit() {
    console.log('Formulario enviado:', this.formData);
    this.submitted = true;
    
    setTimeout(() => {
      this.submitted = false;
      this.formData = { name: '', email: '', plan: '', message: '' };
    }, 3000);
  }
}