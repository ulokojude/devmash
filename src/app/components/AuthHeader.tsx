
type AuthHeaderPaameter = {
  pageTitle: string 
}

export default function AuthHeader ({pageTitle}: AuthHeaderPaameter) {
  return (
    <div className="text-center mb-6">
      <div className="text-2xl font-bold tracking-tight mb-3 font-sans">
        DevMash
      </div>
      <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
        {pageTitle}
      </h1>
    </div>
  );
}