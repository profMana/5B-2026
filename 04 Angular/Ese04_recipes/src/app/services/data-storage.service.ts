import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable, throwError } from 'rxjs';

@Service()
export class DataStorageService 
{
    private httpClient: HttpClient = inject(HttpClient);
    private REST_API_SERVER = "http://localhost:3000/api";

    public sendRequest(method: string, resource: string, params: any={}): Observable<any>
    {
        resource = this.REST_API_SERVER + resource;
        switch(method.toLowerCase())
        {
            case "get":
                return this.httpClient.get(resource, {"params": params})
            case "post":
                return this.httpClient.post(resource, params)
            case "patch":
                return this.httpClient.patch(resource, params)
            case "put":
                return this.httpClient.put(resource, params)
            case "delete":
                return this.httpClient.delete(resource, {"body": params})
            default:
                return throwError(() => new Error(`Metodo HTTP non supportato: ${method}`))
        }
    }
}

