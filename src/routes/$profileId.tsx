import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { profiles } from "@/db/schema"
import { getDb } from "@/lib/db/client"
import {
  CreateLinkForm,
  type CreateLinkValues,
} from "@/lib/features/profile/components/create-link-form"
import type { Link } from "@/lib/types"
import { createFileRoute, notFound, useRouter } from "@tanstack/react-router"
import { createServerFn } from "@tanstack/react-start"
import { eq, sql } from "drizzle-orm"
import {
  ChevronRightIcon,
  FacebookIcon,
  GithubIcon,
  GlobeIcon,
  InstagramIcon,
} from "lucide-react"

// wrap in use mutation for loading state handling
const newLink = createServerFn({ method: "POST" })
  .inputValidator((d: { link: Link; profileId: string }) => d)
  .handler(async ({ data }) => {
    await getDb()
      .update(profiles)
      .set({
        links: sql`json_insert(${profiles.links}, '$[#]', json(${JSON.stringify(data.link)}))`,
      })
      .where(eq(profiles.id, Number.parseInt(data.profileId, 10)))
  })

const getProfile = createServerFn({ method: "GET" })
  .inputValidator((profileId: string) => Number.parseInt(profileId, 10))
  .handler(async ({ data: profileId }) => {
    return await getDb()
      .select()
      .from(profiles)
      .where(eq(profiles.id, profileId))
      .limit(1)
  })

export const Route = createFileRoute("/$profileId")({
  component: App,
  loader: async ({ params: { profileId } }) => {
    const profile = await getProfile({ data: profileId })
    if (profile.length !== 1) {
      throw notFound()
    }

    return profile[0]
  },
  notFoundComponent: () => (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl">Profile not found</h1>
    </div>
  ),
})

function App() {
  const router = useRouter()

  const profile = Route.useLoaderData()

  const [editing, setEditing] = useState(false)

  const handleCreateLink = async (values: CreateLinkValues) => {
    await new Promise((r) => setTimeout(r, 2000))

    await newLink({
      data: {
        link: { name: values.title, icon: values.social, link: values.link },
        profileId: String(profile.id),
      },
    })
    await router.invalidate()
  }

  return (
    <div className="max-w-4xl mx-auto mt-3 px-3">
      <Card className="w-full">
        <CardHeader className="flex gap-10">
          {/* <img src={profile.image} width={80} height={80} alt={profile.name} /> */}
          <div className="w-full">
            <div className="flex justify-between">
              <CardTitle className="text-5xl">Hi I'm {profile.name}</CardTitle>
              <Button variant="secondary" onClick={() => setEditing(!editing)}>
                {editing ? "Stop editing" : "Edit"}
              </Button>
            </div>
            <CardDescription className="text-xl">
              {profile.description}
            </CardDescription>
          </div>
        </CardHeader>
      </Card>
      <Card className="mt-2 p-2">
        {profile.links.map((link) => (
          <Card key={link.name} className="gap-2">
            <CardContent>
              <div className="flex flex-row justify-between items-center">
                <div className="flex flex-row gap-1">
                  <IconComponent name={link.icon} />
                  <p className="font-semibold">{link.name}</p>
                </div>
                <Button asChild>
                  <a href={link.link} rel="noopener noreferrer" target="_blank">
                    <ChevronRightIcon />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {editing ? (
          <Card>
            <CardContent>
              <CreateLinkForm onSubmit={handleCreateLink} />
            </CardContent>
          </Card>
        ) : null}
      </Card>
    </div>
  )
}

const icons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  github: GithubIcon,
  website: GlobeIcon,
}

function IconComponent({ name, ...props }: { name: keyof typeof icons }) {
  const Icon = icons[name]

  if (!Icon) {
    return null
  }

  return <Icon {...props} />
}
