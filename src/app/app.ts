import { Component, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectCount } from './rx/counter.selector';
import { decrementCounterAction, incrementCounterAction, resetCounterAction, setCounterAction } from './rx/counter.actions';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Powerof } from './cards/powerof/powerof';
import { Rootof } from './cards/rootof/rootof';
import { Fatorial } from './cards/fatorial/fatorial';

@Component({
	selector: 'app-root',
	imports: [MatCardModule, MatInputModule, MatFormFieldModule, MatButtonModule, CommonModule, FormsModule, Powerof, Rootof, Fatorial],
	templateUrl: './app.html',
	styleUrl: './app.scss'
})
export class App {
	public basevalue = signal(0);
	countStore: Observable<number>;
	
	constructor(
		private store: Store<{ count: number }>
	) {
		this.countStore = store.select(selectCount);
		this.countStore.subscribe((value) => {
            this.basevalue.set(value);
		});
	}


	increment() {
		this.store.dispatch(incrementCounterAction());
	}

	decrement() { 
		this.store.dispatch(decrementCounterAction());
	}

	reset() {
		this.store.dispatch(resetCounterAction());
	}

    set() {
        this.store.dispatch(setCounterAction({ 
            value: Number(this.basevalue()) 
        }));
    }
}
