import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando el semillado de la base de datos...')

  // 1. Limpiar datos previos para evitar duplicados (Opcional pero recomendado en desarrollo)
  // El orden importa: de hijos a padres para evitar errores de llaves foráneas
  await prisma.candidateVote.deleteMany()
  await prisma.votingResult.deleteMany()
  await prisma.transmissionReport.deleteMany()
  await prisma.candidate.deleteMany()
  await prisma.votingMachine.deleteMany()
  await prisma.votingTable.deleteMany()
  await prisma.votingCenter.deleteMany()
  await prisma.votingMunicipality.deleteMany()
  await prisma.votingState.deleteMany()
  await prisma.election.deleteMany()

  // 2. Crear una Elección
  const election = await prisma.election.create({
    data: {
      title: 'Elecciones Presidenciales 2026',
      date: new Date('2026-11-22'),
      isActive: true,
    },
  })

  // 3. Crear Geografía Electoral (Estado -> Municipio -> Centro -> Mesa)
  const estado = await prisma.votingState.create({
    data: { description: 'Estado Miranda' },
  })

  const municipio = await prisma.votingMunicipality.create({
    data: {
      description: 'Municipio Chacao',
      votingStateId: estado.id,
    },
  })

  const centro = await prisma.votingCenter.create({
    data: {
      description: 'Centro Electoral Colegio San Ignacio',
      municipalityId: municipio.id,
    },
  })

  const mesa = await prisma.votingTable.create({
    data: {
      description: 'Mesa Número 1',
      votingCenterId: centro.id,
    },
  })

  // 4. Crear una Máquina de Votación y asignarla a la mesa
  const maquina = await prisma.votingMachine.create({
    data: {
      fingerprint: 'VOT-MACH-X900-SERIAL1234',
      tableId: mesa.id,
    },
  })

  // 5. Crear Candidatos vinculados a la Elección (Muchos a Muchos)
  const candidato1 = await prisma.candidate.create({
    data: {
      name: 'Juan Pérez',
      party: 'Partido Democrático Digital',
      elections: {
        connect: { id: election.id },
      },
    },
  })

  const candidato2 = await prisma.candidate.create({
    data: {
      name: 'María Rodríguez',
      party: 'Frente de Innovación Tecnológica',
      elections: {
        connect: { id: election.id },
      },
    },
  })

  console.log({
    eleccion: election.title,
    ubicacion: `${estado.description} -> ${municipio.description}`,
    centro: centro.description,
    maquina: maquina.fingerprint,
    candidatos: [candidato1.name, candidato2.name],
  })

  console.log('✅ Base de datos semillada con éxito.');
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })