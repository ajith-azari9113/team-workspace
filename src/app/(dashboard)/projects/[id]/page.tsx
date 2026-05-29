type ProjectDetailPageProps = {
    params: Promise<{ id: string }>;
}

const ProjectDetailPage = async ({ params }: ProjectDetailPageProps) => {
    const { id } = await params;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Project Detail</h1>
            <p className="text-slate-600">You are viewing project ID: {id}</p>
        </div>
    );

}

export default ProjectDetailPage;