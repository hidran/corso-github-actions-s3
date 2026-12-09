import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly versione = signal('Versione 1');
  protected readonly lezioni = signal([
    'Build Angular in GitHub Actions',
    'Credenziali temporanee con OIDC',
    'Deploy su S3 con aws s3 sync',
  ]);
}
