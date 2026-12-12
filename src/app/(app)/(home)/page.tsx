import { Suspense } from 'react'

import { apiClient } from '~/lib/request'

import { ActivityPostList } from './components/ActivityPostList'
import { HomePageClient } from './HomePageClient'

async function RecentPosts() {
  const response = await apiClient.post.getList(1, 10)
  return <ActivityPostList posts={response.$serialized.data || []} />
}

export default function HomePage() {
  return (
    <HomePageClient>
      <Suspense fallback={null}>
        <RecentPosts />
      </Suspense>
    </HomePageClient>
  )
}
