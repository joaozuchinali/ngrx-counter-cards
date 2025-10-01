import { Component, input, signal} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Store } from '@ngrx/store';
import { selectCount } from '../../rx/counter.selector';

@Component({
    selector: 'app-powerof',
    imports: [MatCardModule],
    templateUrl: './powerof.html',
    styleUrl: './powerof.scss'
})
export class Powerof {
    public name = input();
    public base = input();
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
        const calcValue = this.value ** Number(this.base());
        this.result.set(calcValue);
    }
}
