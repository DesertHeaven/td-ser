export default class XhrApi {
  constructor(baseUrl = 'https://tasks-service-maks1394.amvera.io/tasks') {
    this.baseUrl = baseUrl; // создаю базовый url для запросов и запоминаю его
  }

  request(url, method = 'GET', data = null) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open(method, url);

      // если есть данные (например POST или PATCH), ставим заголовок
      if (data) {
        xhr.setRequestHeader('Content-Type', 'application/json');
      }

      xhr.onload = () => {
        // тут если проверяю статус 200 и подобные в 200 сотке - всё ок
        if (xhr.status >= 200 && xhr.status < 300) {
          // тут распарсить если что из ответа (если он вообще будет)
          const res = xhr.responseText ? JSON.parse(xhr.responseText) : {};
          resolve(res);
        } else {
          // ошибка
          reject(new Error(`XHR ${method} error: ${xhr.status}`));
        }
      };

      // если сеть сломалась (нет инета итд) - сработает этот по идее
      xhr.onerror = () => reject(new Error(`Network error`));

      xhr.send(data ? JSON.stringify(data) : null);
    });
  }

  async getAll() {
    return this.request(
      `${this.baseUrl}`,
      'GET'
    );
  }

  async getById(id) {
    return this.request(`${this.baseUrl}/${id}`, 'GET');
  }

  async create(data) {
    return this.request(this.baseUrl, 'POST', data);
  }

  async update(id, data) {
    return this.request(`${this.baseUrl}/${id}`, 'PATCH', data);
  }

  async delete(id) {
    await this.request(`${this.baseUrl}/${id}`, 'DELETE');
    return { success: true, id };
  }
}