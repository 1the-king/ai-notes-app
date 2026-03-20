export default async function ErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const errorMessage = typeof params.message === 'string' 
    ? params.message 
    : 'Something went wrong during sign in or sign up.'

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <h1 className="text-2xl font-bold text-red-500 mb-4">Authentication Error</h1>
      <p className="text-gray-600 mb-6">{errorMessage}</p>
      <a 
        href="/login" 
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition-colors"
      >
        Try Again
      </a>
    </div>
  )
}
