import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.component.scss',
  templateUrl: './login.component.html',
})
export class Login {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // ruta que l'usuari volia visitar abans de ser redirigit al login (?returnUrl=...)
  protected readonly returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
  protected readonly error = signal<string | null>(null);

  protected readonly form = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { username, password } = this.form.getRawValue();
    if (!this.auth.login(username, password)) {
      this.error.set('Usuari o contrasenya incorrectes.');
      return;
    }
    this.error.set(null);
    // només acceptem rutes internes (han de començar per una sola "/")
    const target =
      this.returnUrl && this.returnUrl.startsWith('/') && !this.returnUrl.startsWith('//')
        ? this.returnUrl
        : '/trades';
    this.router.navigateByUrl(target);
  }

  protected logout(): void {
    this.auth.logout();
  }
}