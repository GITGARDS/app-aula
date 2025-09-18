import { AfterViewInit, Component, ViewChild } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatPaginator, MatPaginatorModule } from "@angular/material/paginator";
import { MatSort, MatSortModule } from "@angular/material/sort";
import { MatTable, MatTableModule } from "@angular/material/table";
import { RouterLink } from "@angular/router";
import Swal from "sweetalert2";
import { CarroslistDataSource, CarroslistItem } from "./carroslist-datasource";

@Component({
  selector: 'app-carroslist',
  templateUrl: './carroslist.component.html',
  styleUrl: './carroslist.component.scss',
  imports: [MatTableModule, MatPaginatorModule, MatSortModule, MatButtonModule, RouterLink],
})
export class CarroslistComponent implements AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<CarroslistItem>;
  dataSource = new CarroslistDataSource();

  /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
  displayedColumns = ['id', 'nome', 'acoes'];

  constructor() {
    let carroNovo = history.state.carroNovo;
    let carroEditado = history.state.carroEditado;

    if (carroNovo) {
      this.dataSource.data.push(carroNovo);
    }

    if (carroEditado) {
      let carro = this.dataSource.data.find((c) => c.id == carroEditado.id);
      if (carro) {
        carro.id = carroEditado.id;
        carro.nome = carroEditado.nome;
      }
    }

  }


  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
    this.table.dataSource = this.dataSource;
  }

  title = 'Lista de Carros';

  deleteById(arg0: any) {
    Swal.fire({
      title: 'Deseja realmente excluir o registro de id ' + arg0 + '?',
      icon: 'warning',
      showConfirmButton: true,
      showCancelButton: true,
      cancelButtonText: 'Cancelar',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'ok',
      confirmButtonColor: '#d33',
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedData = this.dataSource.data.filter((item) => item.id !== arg0);
        this.dataSource.data = updatedData;
        this.table.renderRows();
        Swal.fire({
          title: 'Successo!',
          text: 'Registro excluído com sucesso!',
          icon: 'success',
          confirmButtonText: 'Voltar para a lista',
        });
      }
    });
  }
}
