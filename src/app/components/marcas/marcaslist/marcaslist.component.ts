import { AfterViewInit, Component, ViewChild } from "@angular/core";
import { MatPaginator, MatPaginatorModule } from "@angular/material/paginator";
import { MatSort, MatSortModule } from "@angular/material/sort";
import { MatTable, MatTableModule } from "@angular/material/table";
import { MarcaslistDataSource, MarcaslistItem } from "./marcaslist-datasource";

@Component({
  selector: 'app-marcaslist',
  templateUrl: './marcaslist.component.html',
  styleUrl: './marcaslist.component.scss',
  imports: [MatTableModule, MatPaginatorModule, MatSortModule]
})
export class MarcaslistComponent implements AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<MarcaslistItem>;
  dataSource = new MarcaslistDataSource();

  /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
  displayedColumns = ['id', 'name'];

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
    this.table.dataSource = this.dataSource;
  }
  title = 'Lista de Marcas';
}
