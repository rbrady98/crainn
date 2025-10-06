import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { type AnyFieldMeta, useForm } from "@tanstack/react-form"
import { Loader, Plus } from "lucide-react"
import { z } from "zod"

const createLinkSchema = z.object({
  title: z.string().min(3).max(256),
  social: z.enum(["instagram", "facebook", "github"]),
  link: z.url({ protocol: /^https$/ }),
})

export type CreateLinkValues = z.infer<typeof createLinkSchema>

export function CreateLinkForm({
  onSubmit,
}: {
  onSubmit: (values: CreateLinkValues) => Promise<void>
}) {
  const form = useForm({
    defaultValues: {
      social: "instagram",
      title: "",
      link: "",
    },
    validators: {
      onChange: createLinkSchema,
    },
    onSubmit: async ({ value, formApi }) => {
      const result = createLinkSchema.parse(value)
      await onSubmit(result)
      formApi.reset()
    },
  })

  return (
    <form
      className="flex flex-col gap-3 items-center"
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <form.Field name="social">
        {({ name, state, handleChange, handleBlur }) => (
          <Select
            name={name}
            value={state.value}
            onValueChange={(v) => handleChange(v)}
          >
            <SelectTrigger className="w-4/5" onBlur={handleBlur}>
              <SelectValue placeholder="Social" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="instagram">Instagram</SelectItem>
              <SelectItem value="facebook">Facebook</SelectItem>
              <SelectItem value="github">Github</SelectItem>
            </SelectContent>
          </Select>
        )}
      </form.Field>
      <form.Field name="title">
        {({ name, state, handleChange, handleBlur }) => (
          <div className="w-4/5">
            <Input
              name={name}
              className="mb-1"
              placeholder="Title"
              value={state.value}
              onChange={(e) => handleChange(e.target.value)}
              onBlur={handleBlur}
            />
            <FieldErrors fieldMeta={state.meta} />
          </div>
        )}
      </form.Field>
      <form.Field name="link">
        {({ name, state, handleChange, handleBlur }) => (
          <div className="w-4/5">
            <Input
              name={name}
              className="mb-1"
              placeholder="Link"
              value={state.value}
              onChange={(e) => handleChange(e.target.value)}
              onBlur={handleBlur}
            />
            <FieldErrors fieldMeta={state.meta} />
          </div>
        )}
      </form.Field>
      <form.Subscribe
        selector={(state) => [state.canSubmit, state.isSubmitting]}
      >
        {([canSubmit, isSubmitting]) => (
          <Button
            variant="outline"
            className="w-4/5"
            type="submit"
            disabled={!canSubmit}
          >
            {isSubmitting ? <Loader className="animate-spin" /> : <Plus />}
          </Button>
        )}
      </form.Subscribe>
    </form>
  )
}

function FieldErrors({ fieldMeta }: { fieldMeta: AnyFieldMeta | undefined }) {
  if (!fieldMeta || fieldMeta.errors.length === 0) return null

  return (
    <>
      {fieldMeta.isTouched && !fieldMeta.isValid ? (
        <ul className="ml-1 flex flex-col gap-1">
          {fieldMeta.errors.map((err) => (
            <li key={err?.message} className="text-red-500 text-sm">
              {err?.message}
            </li>
          ))}
        </ul>
      ) : null}
    </>
  )
}
