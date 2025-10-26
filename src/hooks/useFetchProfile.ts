/* eslint-disable @typescript-eslint/no-explicit-any */
// useFetchProfile.ts
import { useState, useCallback, useEffect } from "react";
import type { ICards } from "../components/utils/customTypes";
import { fetcher } from "../page/utils/utils";
interface FetchResult {
    data: ICards[] | null;
    isLoading: boolean;
    error: string | null;
    handleRefetch: () => void;
}
export interface IFetchedUser {
    imgUrl: string;
    title?: string;
    userName: string;
    // Add any other properties your API returns
}

// customHook 
export function useFetchProfile<T>(defaultProfiles: ICards[]): FetchResult {
    // State management for the data fetching
    const [fetchedData, setFetchedData] = useState<T[] | null>(null);
    const [isLoading, setLoading] = useState(false);
    const [error, setErrorMessage] = useState<string | null>(null);
    // The core async fetch function, memoized with useCallback
    const fetchCb = useCallback(async () => {
        // Simple caching check: if data already exists, skip fetch
        if (fetchedData) return;

        setLoading(true);
        setErrorMessage(null);

        handleFetch(setFetchedData, setErrorMessage, setLoading)
    }, [fetchedData]);
    // Add an empty dependency array here to treat this as initial fetch logic

    // Effect to trigger the fetch function only on component mount
    useEffect(() => {
        fetchCb();
    }, [fetchCb]); // Dependency is required by ESLint, but handleFetch is stable

    // Transform the raw fetched data into the ICards format
    const usersList = setUserList(defaultProfiles, fetchedData, fetchCb)

    return {
        data: usersList,
        isLoading,
        error,
        handleRefetch: fetchCb // Expose the fetch function for re-run/refetch
    };

}

function setUserList(defaultProfiles: ICards[], fetchedData: any, fetchCb: any): ICards[] {
    if (!(fetchedData && fetchedData.length > 0)) {
        return defaultProfiles
    }
    return fetchedData.map((user: ICards) => ({
        imgUrl: user.imgUrl,
        title: user.title,
        userName: user.userName,
        authUser: fetchCb
    }))
}
async function handleFetch<T>(
    setFetchedData: React.Dispatch<React.SetStateAction<T[] | null>>,
    setErrorMessage: React.Dispatch<React.SetStateAction<string | null>>,
    setLoading: React.Dispatch<React.SetStateAction<boolean>>
) {
    try {
        const response = await fetcher({
            body: null,
            methodParam: "POST",
            api: "usersProfileList"
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to fetch: ${response.status} - ${errorText}`);
        }

        const result = await response.json();
        setFetchedData(result);

    } catch (err) {
        console.error("Fetch Error:", err);
        setErrorMessage(err instanceof Error ? err.message : "An unknown error occurred.");
        setFetchedData(null);
    } finally {
        setLoading(false);
    }
}