import JobsListClient from "@/components/jobs/JobsListClient";

export default function DrdoJobsPage() {
    return <JobsListClient defaultTab="govt" />; // mapped to govt or we could add a specific drdo filter later
}
