import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

interface Crumb { label: string; url: string; }

@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink],
  template: `
    <nav aria-label="Fil d'Ariadna" class="crumbs">
      <a routerLink="/">Inici</a>
      @for (c of crumbs(); track c.url; let last = $last) {
        <span aria-hidden="true"> / </span>
        @if (last) {
          <span aria-current="page">{{ c.label }}</span>
        } @else {
          <a [routerLink]="c.url">{{ c.label }}</a>
        }
      }
    </nav>
  `,
  styles: `.crumbs { padding: .5rem 1rem; font-size: .9rem; }`,
})
export class BreadcrumbsComponent {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  crumbs = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      startWith(null),
      map(() => this.build(this.route.root)),
    ),
    { initialValue: [] as Crumb[] },
  );

  private build(route: ActivatedRoute, url = '', acc: Crumb[] = []): Crumb[] {
    const child = route.firstChild;
    if (!child) return acc;
    const segment = child.snapshot.url.map(s => s.path).join('/');
    if (segment) url += '/' + segment;
    const label = child.snapshot.data['breadcrumb'];
    if (label && segment) acc.push({ label, url });
    return this.build(child, url, acc);
  }
}