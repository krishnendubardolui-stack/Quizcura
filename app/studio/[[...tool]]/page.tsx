import { NextStudio } from 'next-sanity/studio'
// We removed one '../' so it correctly points to the root folder
import config from '../../../sanity.config'

export default function StudioPage() {
  return <NextStudio config={config} />
}