export const LOCATION = {
  city: 'Jakarta',
  latitude: -6.2088,
  longitude: 106.8456,
  timeZone: 'Asia/Jakarta',
} as const

export type CloudVariant = 'puffy' | 'long' | 'wisp'

type CloudShapeData = {
  viewBox: string
  circles: ReadonlyArray<readonly [cx: number, cy: number, r: number]>
  base: { x: number; y: number; width: number; height: number }
}

export const CLOUD_SHAPES: Record<CloudVariant, CloudShapeData> = {
  puffy: {
    viewBox: '0 0 120 60',
    circles: [
      [35, 35, 20],
      [62, 25, 25],
      [88, 36, 18],
    ],
    base: { x: 20, y: 36, width: 85, height: 22 },
  },
  long: {
    viewBox: '0 0 160 50',
    circles: [
      [30, 32, 16],
      [58, 24, 20],
      [90, 22, 22],
      [120, 30, 16],
    ],
    base: { x: 16, y: 30, width: 128, height: 18 },
  },
  wisp: {
    viewBox: '0 0 100 40',
    circles: [
      [30, 24, 12],
      [52, 18, 15],
      [72, 24, 11],
    ],
    base: { x: 18, y: 22, width: 66, height: 14 },
  },
}

type Cloud = {
  variant: CloudVariant
  top: string
  width: number
  opacity: number
  blur: number // px — makin jauh makin blur
  duration: number
  delay: number
  restX: number
}

// diurutkan dari jauh → dekat, jadi awan dekat ke-render di atas
export const CLOUDS: ReadonlyArray<Cloud> = [
  {
    variant: 'wisp',
    top: '12%',
    width: 70,
    opacity: 0.35,
    blur: 3,
    duration: 140,
    delay: -40,
    restX: 60,
  },
  {
    variant: 'long',
    top: '30%',
    width: 110,
    opacity: 0.4,
    blur: 2.5,
    duration: 160,
    delay: -90,
    restX: 15,
  },
  {
    variant: 'puffy',
    top: '6%',
    width: 120,
    opacity: 0.7,
    blur: 1.5,
    duration: 90,
    delay: -20,
    restX: 30,
  },
  {
    variant: 'wisp',
    top: '50%',
    width: 90,
    opacity: 0.55,
    blur: 2,
    duration: 110,
    delay: -65,
    restX: 70,
  },
  {
    variant: 'puffy',
    top: '66%',
    width: 150,
    opacity: 0.75,
    blur: 1,
    duration: 75,
    delay: -35,
    restX: 40,
  },
]
