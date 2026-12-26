---
title: "TITLE"
description: "One or two sentences: what the reader will have running at the end."
categories: [ Kubernetes ]
# image: /assets/images/covers/my-cover.webp
time: "45 minutes"
tested_with: [ "Kubernetes 1.x", "Helm 3.x" ]
# code: https://github.com/DragomirAlin/my-repo
---

Start with the problem you had, in two or three sentences. Then say what you will build and show the finished result, as a screenshot or a diagram.

## What you need

- A running cluster ([how I set mine up](/deploy-kubernetes-on-openstack))
- The tools and versions, with links

## Install the first piece

Say what this step does and why, then give the command.

```shell
kubectl get nodes
```

Show what the reader should see, so they know it worked.

```text
NAME       STATUS   ROLES           AGE   VERSION
master-1   Ready    control-plane   5m    v1.x
```
{: .output}

Name the file whenever the reader has to create one.

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: demo
```
{: data-file="namespace.yaml"}

Explain the lines that matter, not every line.
{: .note}

Mention anything that costs money, deletes data or is unsafe in production.
{: .warning}

## See it working

Finish with proof: a request, a dashboard or a log line.

Run `curl https://demo.example.com` and you should get a 200 response.
{: .check}

## What went wrong

The errors you hit and how you fixed them. This is the part people search for.

## Clean up

```shell
kubectl delete namespace demo
```

## Next

What you would do differently, and the next article in the series.
