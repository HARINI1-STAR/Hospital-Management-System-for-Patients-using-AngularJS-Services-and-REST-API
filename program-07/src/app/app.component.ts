import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService } from './services/patient.service';
import { Patient } from './models/patient.model';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
    patients: Patient[] = [];
    newPatient: Patient = { name: '', age: 0, gender: '' };

    constructor(private patientService: PatientService) { }

    ngOnInit() {
        this.loadPatients();
    }

    loadPatients() {
        this.patientService.getPatients().subscribe(data => {
            this.patients = data;
        });
    }

    addPatient() {
        if (this.newPatient.name && this.newPatient.age && this.newPatient.gender) {
            this.patientService.addPatient(this.newPatient).subscribe(() => {
                this.newPatient = { name: '', age: 0, gender: '' };
                this.loadPatients();
            });
        }
    }
}
