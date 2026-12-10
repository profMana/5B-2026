import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Importo JSON per caricamento dati iniziali
import workersJson from './workers.json'
<<<<<<< HEAD

@Component({
  imports: [FormsModule, CommonModule],
=======
// Importo componente workers
import { Lavoratore, Worker } from '../worker/worker';

@Component({
  imports: [FormsModule, CommonModule, Worker],
>>>>>>> 6b72b08cca5f935e86f8f9738b8202181461fdde
  selector: 'app-workers-list',
  styleUrl: './workers-list.css',
  templateUrl: './workers-list.html',
})
export class WorkersList {
<<<<<<< HEAD

  mestieri: string[] = ['Muratore', 'Idraulico', 'Elettricista', 'Falegname', 
      'Imbianchino', 'Giardiniere', 'Meccanico', 'Cuoco'];
  
=======
  public workers: Lavoratore[] = workersJson;
  mestieri: string[] = ['Muratore', 'Idraulico', 'Elettricista', 'Falegname',
    'Imbianchino', 'Giardiniere', 'Meccanico', 'Cuoco'];

>>>>>>> 6b72b08cca5f935e86f8f9738b8202181461fdde
  // Definizione dei valori iniziali (BINDING-BIDIREZIONALE)
  nome: string = '';
  cognome: string = '';
  mestiere: string = 'Muratore';
  disponibile: boolean = true;
  anniEsperienza: number = 0;

<<<<<<< HEAD

=======
  addWorker(): void {
    const nuovoWorker: Lavoratore = {
      nome: this.nome.trim(),
      cognome: this.cognome.trim(),
      mestiere: this.mestiere,
      anniEsperienza: this.anniEsperienza,
      disponibile: this.disponibile,
      icon: '👷'
    };
    this.workers.push(nuovoWorker)

    // RESET CAMPI
    this.nome = '';
    this.cognome = '';
    this.mestiere = 'Muratore';
    this.disponibile = true;
    this.anniEsperienza = 0;
    document.getElementById('txtNome')?.focus();
  }

  onDeleteWorker(workerDaEliminare: Lavoratore):void{
    this.workers = this.workers.filter(worker => worker != workerDaEliminare);
  }
>>>>>>> 6b72b08cca5f935e86f8f9738b8202181461fdde
}
