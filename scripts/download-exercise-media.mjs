import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const datasetUrl = 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/data/exercises.json'
const publicRoot = join(process.cwd(), 'public')
const catalogPath = join(process.cwd(), 'src/data/exercisesData.ts')

const dataset = await fetch(datasetUrl).then((response) => {
  if (!response.ok) throw new Error(`Dataset download failed: ${response.status}`)
  return response.json()
})

const media = [...new Set(dataset.flatMap((exercise) => [exercise.image, exercise.gif_url].filter(Boolean)))]
const sourcePrefix = 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/'

for (const relativePath of media) {
  const outputPath = join(publicRoot, 'exercises', relativePath)
  await mkdir(dirname(outputPath), { recursive: true })
  try {
    const response = await fetch(`${sourcePrefix}${relativePath}`)
    if (!response.ok) throw new Error(`${response.status}`)
    await writeFile(outputPath, Buffer.from(await response.arrayBuffer()))
    console.log(`Downloaded ${relativePath}`)
  } catch (error) {
    console.error(`Failed ${relativePath}: ${error.message}`)
    process.exitCode = 1
  }
}

const catalog = await readFile(catalogPath, 'utf8')
const updatedCatalog = catalog.replaceAll(sourcePrefix, '/exercises/')
if (updatedCatalog !== catalog) await writeFile(catalogPath, updatedCatalog)

console.log(`Downloaded ${media.length} exercise media files to public/exercises/`)
console.log('Source: hasaneyldrm/exercises-dataset; usage: non-commercial only.')
