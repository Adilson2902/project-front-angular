# Cadastro de clientes em Angular

**Angular · TypeScript · HttpClient**

O formulário coleta nome, e-mail e telefone e delega o envio ao serviço de cadastro. O serviço centraliza a URL e o corpo do POST.

## Por onde começar

- [src/app/app.component.html](./src/app/app.component.html)
- [src/app/app.component.ts](./src/app/app.component.ts)
- [src/service/cadastro.service.ts](./src/service/cadastro.service.ts)

## Execução local

```bash
npm install
npm start
```

## Como conferir

Inicie a [API em Spring Boot](https://github.com/Adilson2902/project-back-java) na porta 8080. Abra `http://localhost:4200`, envie dados fictícios e confira as chaves `name`, `email` e `phone` na aba Rede. O projeto foi iniciado com Angular CLI.
