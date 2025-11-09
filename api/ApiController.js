export default class ApiController {
  constructor(apiImplementation) {
    this.api = apiImplementation;
  }

  async getAll() {
    try {
      const result = await this.api.getAll();
      console.log('Получить все задачи:', result);
      return result;
    } catch (error) {
      console.error('Ошибка в getAll:', error);
      throw error;
    }
  }

  async getById(id) {
    try {
      const result = await this.api.getById(125); // Максим, тут в статике указываю, если кто-то из стажеров удалил её просто меняем на актуальную любую
      console.log('Получаю по айдишнику:', result);
      return result;
    } catch (error) {
      console.error(`Ошибка в getById(${id}):`, error);
      throw error;
    }
  }

  async create(data) {
    try {
      const result = await this.api.create(data);
      console.log('Создал задачу:', result);
      return result;
    } catch (error) {
      console.error('Ошибка в create:', error);
      throw error;
    }
  }

  async update(id, data) {
    try {
      const result = await this.api.update(125, data);
      console.log('Обновил задачу:', result);
      return result;
    } catch (error) {
      console.error(`Ошибка в update(${id}):`, error);
      throw error;
    }
  }

  async delete(id) {
    try {
      const result = await this.api.delete(125); // Максим, тут в статике указываю, если кто-то из стажеров удалил её просто меняем на актуальную любую чтобы удалить уже
      console.log('Удалил по айдишнику:', result);
      return result;
    } catch (error) {
      console.error(`Ошибка в delete(${id}):`, error);
      throw error;
    }
  }
}