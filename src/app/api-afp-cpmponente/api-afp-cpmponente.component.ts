import { HttpHeaders, HttpClient, HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-api-afp-cpmponente',
  templateUrl: './api-afp-cpmponente.component.html',
  styleUrls: ['./api-afp-cpmponente.component.css']
})
export class ApiAfpCpmponenteComponent {

   Title = 'Consultas de Valores Cuotas AFP';

  public listaAFPs: string[] = [
    'capital',
    'cuprum',
    'habitat',
    'modelo',
    'planvital',
    'provida',
    'uno'
  ];

  public listaFondos: string[] = ['A', 'B', 'C', 'D', 'E'];

  public afpSeleccionada: string = '';
  public fondoSeleccionado: string = '';
  public fechaInicial: string = '';
  public fechaFinal: string = '';
  public apikey: string ='b90535caa165b1d11917d8417abd282cf7094c75a5';

  public resultados: any[] = [];
  public consultado = false;

  constructor(private http: HttpClient) {}

  consultarAPI() {

    if (!this.afpSeleccionada || !this.fondoSeleccionado || !this.fechaInicial || !this.fechaFinal) {
      alert('Debes completar todos los campos');
      return;
    }

    const headers = new HttpHeaders({
    'x-api-key': 'b90535caa165b1d11917d8417abd282cf7094c75a5'
    // o
    // 'Authorization': 'Bearer TU_API_KEY'
  });

    let params = new HttpParams()
      .set('listaAFPs', this.afpSeleccionada)
      .set('listaFondos', this.fondoSeleccionado)
      .set('fechaInicial', this.fechaInicial)
      .set('fechaFinal', this.fechaFinal);

    this.http.get<any[]>('/api/Cuota/ObtenerCuotas', { headers, params })
      .subscribe({
        next: data => {
          this.resultados = data;
          this.consultado = true;
          console.log(data);
        },
        error: err => {
          console.error(err);
          alert('Error al consultar la API');
        }
      });
  }
}
