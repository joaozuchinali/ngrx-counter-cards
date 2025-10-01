import { Component, input, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Store } from '@ngrx/store';
import { selectCount } from '../../rx/counter.selector';

@Component({
    selector: 'app-fatorial',
    imports: [MatCardModule],
    templateUrl: './fatorial.html',
    styleUrl: './fatorial.scss'
})
export class Fatorial {
    protected value = signal(0);
    protected result = signal(0);

    constructor(
        private store: Store<{ count: number }>
    ) { 
        this.store.select(selectCount).subscribe((value) => {
            this.value.set(value ? value : 0);
            this.calc();
        });
    }

    calc() {
        this.result.set(this.value() === 0 ? 0 : 1);
        for (let i = 1; i <= this.value(); i++) {
            this.result.set(this.result() * i);
        }
        console.log(this.result());
    }
}
