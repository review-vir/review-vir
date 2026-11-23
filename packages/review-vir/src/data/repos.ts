import {arrayToObject} from '@augment-vir/common';
import {type GitRepo} from '@review-vir/adapter-core';
import {parseUrl} from 'url-vir';
import {type AllServiceGitData} from './all-adapters.js';

/** A short display name for a repo, like `owner/repo-name`. */
export function getRepoLabel(repoHtmlUrl: string): string {
    try {
        return parseUrl(repoHtmlUrl).paths.join('/') || repoHtmlUrl;
    } catch {
        return repoHtmlUrl;
    }
}

/** Every repo that any loaded pull request targets, deduplicated by HTML URL. */
export function listKnownRepos(allData: Readonly<AllServiceGitData>): GitRepo[] {
    const pullRequests = Object.values(allData)
        .flat()
        .flatMap((entry) => entry.pullRequests);

    return Object.values(
        arrayToObject(
            pullRequests,
            (pullRequest) => {
                const repo = pullRequest.branches.targetBranch.repo;
                return {
                    key: repo.htmlUrl,
                    value: repo,
                };
            },
            {
                useRequired: true,
            },
        ),
    );
}
