import { Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { ActivatedRoute, Router } from "@angular/router";
import Swal from "sweetalert2";

@Component({
  selector: 'app-carrosdetails',
  templateUrl: './carrosdetails.component.html',
  styleUrl: './carrosdetails.component.scss',
  imports: [
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatRadioModule,
    MatCardModule,
    ReactiveFormsModule,
  ],
})
export class CarrosdetailsComponent {
  title = 'Cadastro de Carro';
  private fb = inject(FormBuilder);
  form = this.fb.group({
    id: [0],
    nome: ['', Validators.required],
  });

  activatedroute = inject(ActivatedRoute);
  router = inject(Router);

  constructor() {
    this.definicaoDeCarregamento();
  }

  definicaoDeCarregamento() {
    const id = this.activatedroute.snapshot.paramMap.get('id');
    if (id) {
      this.title = `Editando Carro: ${id}`;

      const carro = this.findbyId(id);

      this.form.patchValue({
        id: carro.id,
        nome: carro.nome,
      });
    } else {
      this.title = 'Novo Carro';
    }
  }

  findbyId(id: any) {
    return { id: id, nome: 'Carro ' + id };
  }

  onSubmit(): void {
    if (this.form.valid) {
      console.log(this.form.value);
      if (this.form.value.id && this.form.value.id > 0) {
        this.router.navigate(['/admin/carros'], { state: { carroEditado: this.form.value } });
        this.mensagem('Successo!', 'Editado com sucesso!', 'success', "Voltar para a lista");
      } else {
        this.router.navigate(['/admin/carros'], { state: { carroNovo: this.form.value } });
        this.mensagem('Successo!', 'Incluido com sucesso!', 'success', "Voltar para a lista");
      }
    }
  }
  mensagem(title: string, text: string, icon: any, confirmButtonText: string = 'OK') {
    Swal.fire({
      title,
      text,
      icon,
      confirmButtonText
    });
  }
}
