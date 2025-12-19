import JobDetailsClient from "@/components/jobs/JobDetailsClient";


export default async function JobDetailsPage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    return <JobDetailsClient id={params.id} />;
}
