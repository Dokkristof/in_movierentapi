import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.User) {
    await db.User.bulkCreate([
      { name: 'mari', email: 'mari@valahol.lan', password: '$2a$10$BqMt/O121JtiuCT7Gq74IeLACseID9CH2jvsXZKHO4NLvnR9DxgtC', roleId: 1 }
    ]);
  }else {
    const now = new Date();
    await QueryInterface.bulkInsert('users', [
      { name: 'mari', email: 'mari@valahol.lan', password: '$2a$10$BqMt/O121JtiuCT7Gq74IeLACseID9CH2jvsXZKHO4NLvnR9DxgtC', roleId: 1, createdAt: now, updatedAt: now }
    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('users');
}

export { up, down }
