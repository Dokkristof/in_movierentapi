import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
    if(db.Movie){
        await db.Movie.bulkCreate([
            {id: 1, title: 'Eredet', director: 'Christopher Nolan', releaseYear: 2010},
            {id: 2, title: 'Ponyvaregény', director: 'Quentin Tarantino', releaseYear: 1994},
            {id: 3, title: 'Gladiátor', director: 'Riddley Scott', releaseYear: 2000},
            {id: 4, title: 'A keresztapa', director: 'Francis Ford Coppola', releaseYear: 1970},
        ]);
    }else{
        const now = new Date();
        await QueryInterface.bulkInsert('movies', [
            {id: 1, title: 'Eredet', director: 'Christopher Nolan', releaseYear: 2010, createdAt: now, updatedAt: now},
            {id: 2, title: 'Ponyvaregény', director: 'Quentin Tarantino', releaseYear: 1994, createdAt: now, updatedAt: now},
            {id: 3, title: 'Gladiátor', director: 'Riddley Scott', releaseYear: 2000, createdAt: now, updatedAt: now},
            {id: 4, title: 'A keresztapa', director: 'Francis Ford Coppola', releaseYear: 1970, createdAt: now, updatedAt: now},
        ]);
    }
}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('movies', null, {});
}

export { up, down }

