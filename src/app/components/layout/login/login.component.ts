import { Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { Router } from "@angular/router";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  imports: [
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatRadioModule,
    MatCardModule,
    ReactiveFormsModule,
  ],
})
export class LoginComponent {
  rotas = inject(Router);
  private fb = inject(FormBuilder);
  form = this.fb.group({
    usuario: ['admin', Validators.required],
    senha: ['admin', Validators.required],
  });

  onSubmit(): void {
    if (this.form.valid) {
      console.log('submit', this.form.value);
      if (this.form.value.usuario === 'admin' && this.form.value.senha === 'admin') {
        this.rotas.navigateByUrl('/admin/carros');
      } else {
        alert('Usuario ou senha esta incorretos!');
      }
    }
  }
}
