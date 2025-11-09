export default class FetchApi {
  constructor(baseUrl = 'https://tasks-service-maks1394.amvera.io/tasks') {
    this.baseUrl = baseUrl; // создаю базовый url-мурл для запросов
  }

  async getAll() {
    const res = await fetch(`${this.baseUrl}`, );
    if (!res.ok) throw new Error(`Ошибка получения данных: ${res.status}`); // все, причем и чужестранные
    return await res.json();
  }

  async getById(id) {
    const res = await fetch(`${this.baseUrl}/${id}`); // по айдишнику
    if (!res.ok) throw new Error(`Не получилось братан по ID: ${res.status}`);
    return await res.json();
  }

  async create(data) {
    const res = await fetch(this.baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Ошибка при POST запросе: ${res.status}`);
    return await res.json();
  }

  async update(id, data) {
    const res = await fetch(`${this.baseUrl}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Ошибка при PATCH запросе: ${res.status}`);
    return await res.json();
  }

  async delete(id) {
    const res = await fetch(`${this.baseUrl}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(`Ошибка при удалении: ${res.status}`);
    return { success: true, id };
  }
}