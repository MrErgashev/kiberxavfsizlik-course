import { readFileSync, writeFileSync } from 'fs'
import JSZip from 'jszip'
import { XMLParser } from 'fast-xml-parser'

interface RawSlide {
  slideNumber: number
  title: string
  bullets: string[]
  notes: string
}

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  isArray: (name) => ['a:p', 'a:r', 'p:sp'].includes(name),
})

function extractText(paragraphs: any[]): string[] {
  if (!paragraphs) return []
  const lines: string[] = []
  for (const p of paragraphs) {
    const runs = p?.['a:r']
    if (!runs) continue
    const line = runs.map((r: any) => r?.['a:t'] ?? '').join('')
    if (line.trim()) lines.push(line.trim())
  }
  return lines
}

async function main() {
  const inputFile = process.argv[2]
  if (!inputFile) {
    console.error('Usage: tsx scripts/extract-pptx.ts <path-to-pptx>')
    process.exit(1)
  }

  const buffer = readFileSync(inputFile)
  const zip = await JSZip.loadAsync(buffer)

  // Find all slide files
  const slideFiles = Object.keys(zip.files)
    .filter(f => /^ppt\/slides\/slide\d+\.xml$/.test(f))
    .sort((a, b) => {
      const numA = parseInt(a.match(/slide(\d+)/)?.[1] ?? '0')
      const numB = parseInt(b.match(/slide(\d+)/)?.[1] ?? '0')
      return numA - numB
    })

  console.log(`Found ${slideFiles.length} slides`)

  const slides: RawSlide[] = []

  for (const slideFile of slideFiles) {
    const slideNum = parseInt(slideFile.match(/slide(\d+)/)?.[1] ?? '0')
    const xml = await zip.file(slideFile)!.async('text')
    const parsed = parser.parse(xml)

    const shapes = parsed?.['p:sld']?.['p:cSld']?.['p:spTree']?.['p:sp'] ?? []

    let title = ''
    const bullets: string[] = []

    for (const shape of shapes) {
      const ph = shape?.['p:nvSpPr']?.['p:nvPr']?.['p:ph']
      const phType = ph?.['@_type'] ?? ''
      const paragraphs = shape?.['p:txBody']?.['a:p'] ?? []
      const texts = extractText(Array.isArray(paragraphs) ? paragraphs : [paragraphs])

      if (phType === 'title' || phType === 'ctrTitle') {
        title = texts.join(' ')
      } else if (texts.length > 0) {
        bullets.push(...texts)
      }
    }

    // Fallback: if no title found, use first text
    if (!title && bullets.length > 0) {
      title = bullets.shift()!
    }

    // Try to get notes
    let notes = ''
    const notesFile = `ppt/notesSlides/notesSlide${slideNum}.xml`
    if (zip.files[notesFile]) {
      try {
        const notesXml = await zip.file(notesFile)!.async('text')
        const notesParsed = parser.parse(notesXml)
        const noteShapes = notesParsed?.['p:notes']?.['p:cSld']?.['p:spTree']?.['p:sp'] ?? []
        for (const shape of noteShapes) {
          const ph = shape?.['p:nvSpPr']?.['p:nvPr']?.['p:ph']
          if (ph?.['@_type'] === 'body') {
            const paragraphs = shape?.['p:txBody']?.['a:p'] ?? []
            const texts = extractText(Array.isArray(paragraphs) ? paragraphs : [paragraphs])
            notes = texts.join('\n')
          }
        }
      } catch {
        // notes not found
      }
    }

    slides.push({ slideNumber: slideNum, title, bullets, notes })
    console.log(`  Slide ${slideNum}: ${title || '(no title)'}`)
  }

  const outputFile = 'scripts/raw-slides.json'
  writeFileSync(outputFile, JSON.stringify(slides, null, 2), 'utf-8')
  console.log(`\nOutput written to ${outputFile}`)
}

main().catch(err => {
  console.error('Error:', err)
  process.exit(1)
})
