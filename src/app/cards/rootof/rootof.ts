import { Component, input, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Store } from '@ngrx/store';
import { selectCount } from '../../rx/counter.selector';

@Component({
    selector: 'app-rootof',
    imports: [MatCardModule],
    templateUrl: './rootof.html',
    styleUrl: './rootof.scss'
})
export class Rootof {
    public name = input();
    public root = input<number>();
    protected result = signal(0);
    private value = 0;

    constructor(
        private store: Store<{ count: number }>
    ) { 
        let first = true;
        this.store.select(selectCount).subscribe((value) => {
            if (first) {
                first = false;
                return;
            }   

            this.value = value;
            this.calc();
        });
    }

    calc() {
        const calcValue = Number(this.value) ** (1 / Number(this.root()));
        this.result.set(Number(calcValue.toFixed(3)));
    }
}
