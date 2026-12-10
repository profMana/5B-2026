<<<<<<< HEAD
import { Component } from '@angular/core';
=======
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
>>>>>>> 6b72b08cca5f935e86f8f9738b8202181461fdde

export interface Lavoratore{
  nome: string;
  cognome: string;
  mestiere: string;
  anniEsperienza: number;
  disponibile: boolean;
  icon: string;
}

@Component({
<<<<<<< HEAD
  imports: [],
=======
  imports: [CommonModule],
>>>>>>> 6b72b08cca5f935e86f8f9738b8202181461fdde
  selector: 'app-worker',
  styleUrl: './worker.css',
  templateUrl: './worker.html',
})

<<<<<<< HEAD

export class Worker {
  
=======
export class Worker {
  /* currentWorker : Lavoratore = {
    nome: 'Mario',
    cognome: 'Rossi',
    mestiere: 'Idraulico',
    anniEsperienza: 5,
    disponibile: false,
    icon: '🧑'
  } */
  @Input({required: true}) currentWorker!: Lavoratore;

  @Output() readonly deleteWorkerEvent = new EventEmitter<Lavoratore>();

  getStyle(worker: Lavoratore): Record<string, string>{
    return {
      'border-left-color': worker.disponibile ? '#6d5bd0' : '#bd5847'
    };
  }
  updateStatus(): void{
    this.currentWorker.disponibile = !this.currentWorker.disponibile;
  }
  deleteWorker(): void{
    this.deleteWorkerEvent.emit(this.currentWorker);
  }
>>>>>>> 6b72b08cca5f935e86f8f9738b8202181461fdde
}
