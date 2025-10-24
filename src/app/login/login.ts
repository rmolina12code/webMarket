import { CommonModule } from '@angular/common';
import { Component, NgZone, AfterViewInit, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

declare const google: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatIconModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements AfterViewInit {

  hide = signal(true);

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    pass:  new FormControl('', Validators.required),
  });

  constructor(private ngZone: NgZone) { }

  ngAfterViewInit(): void {
    this.initializeGoogleSignIn();
  }

  initializeGoogleSignIn(): void {
      google.accounts.id.initialize({
        client_id: "944208526309-tep81ohkldukiu491crp1k1mvahv5bh3.apps.googleusercontent.com",
        callback: (response: any) => this.handleCredentialResponse(response)
      });

      const buttonContainer = document.getElementById('google-signin-button');
      if (buttonContainer) {
        google.accounts.id.renderButton(buttonContainer, {
          theme: 'outline',
          size: 'large'
        });
        google.accounts.id.prompt(); // Opcional: muestra el login One Tap
      } else {
        console.error('Elemento #google-signin-button no encontrado en el DOM.');
      }
  }

  handleCredentialResponse(response: any): void {
    console.log('✅ Token JWT recibido:', response.credential);

    this.ngZone.run(() => {
      // Aquí iría tu lógica: navegación, guardar token, etc.
    });
  }

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
}
