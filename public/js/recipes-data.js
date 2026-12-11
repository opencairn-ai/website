window.CAIRN_RECIPES = {
  "repo": "https://github.com/opencairn-ai/cairn-stack",
  "branch": "main",
  "commit": "ccda384",
  "commitDate": "2026-10-16",
  "defaultId": "cpu-any/MiniCPM5-1B/openbmb/vllm",
  "benchmarks": {
    "sources": [
      {
        "name": "Hugging Face",
        "url": "https://huggingface.co"
      },
      {
        "name": "Artificial Analysis",
        "url": "https://artificialanalysis.ai"
      }
    ],
    "date": "2026-11-17",
    "intelligenceIndexVersion": 5,
    "floor": 18.5
  },
  "recipes": [
    {
      "id": "cpu-any/MiniCPM5-1B/openbmb/vllm",
      "hardware": "cpu-any",
      "model": "MiniCPM5-1B",
      "publisher": "openbmb",
      "server": "vllm",
      "hardwareLabel": "CPU",
      "serverLabel": "vLLM",
      "image": "vllm/vllm-openai-cpu:v0.30.0",
      "facts": {
        "context": 65536,
        "tools": false,
        "reasoning": false
      },
      "files": [
        {
          "name": "README.md",
          "text": "# MiniCPM5-1B - vLLM on CPU\n\nThis recipe serves the openbmb/MiniCPM5-1B model. It uses the vLLM server on CPU hardware. This is an example recipe."
        },
        {
          "name": "model-server-config.yaml",
          "text": "model: openbmb/MiniCPM5-1B\nmax-model-len: 65536"
        },
        {
          "name": "compose.yaml",
          "text": "services:\n  model-server:\n    image: vllm/vllm-openai-cpu:v0.30.0\n    shm_size: 4gb"
        },
        {
          "name": ".env",
          "text": "VLLM_CPU_KVCACHE_SPACE=2  # in GiB"
        }
      ],
      "evidence": {
        "model": "openbmb/MiniCPM5-1B",
        "readsImages": false,
        "intelligence": null,
        "places": {}
      },
      "useCases": [
        "chat"
      ]
    },
    {
      "id": "nvidia-any/MiniCPM5-1B/openbmb/sglang",
      "hardware": "nvidia-any",
      "model": "MiniCPM5-1B",
      "publisher": "openbmb",
      "server": "sglang",
      "hardwareLabel": "NVIDIA GPU",
      "serverLabel": "SGLang",
      "image": "lmsysorg/sglang:v0.5.21",
      "facts": {
        "context": null,
        "tools": false,
        "reasoning": false
      },
      "files": [
        {
          "name": "README.md",
          "text": "# MiniCPM5-1B - SGLang on NVIDIA GPU\n\nThis recipe serves the openbmb/MiniCPM5-1B model. It uses the SGLang server on NVIDIA GPU hardware. This is an example recipe."
        },
        {
          "name": "model-server-config.yaml",
          "text": "## Avoids bug in v0.5.21 when defining the model in the config.yaml:\n##   Error: --model-path is required. Please provide the path to the model.\n# model-path: openbmb/MiniCPM5-1B\nmem-fraction-static: 0.20"
        },
        {
          "name": "compose.yaml",
          "text": "services:\n  model-server:\n    runtime: nvidia\n    shm_size: 4gb\n    command:\n      ## The --model-path argument must go in model-server-config.yaml. A bug in SGLang v0.5.21 prevents this:\n      ##   Error: --model-path is required. Please provide the path to the model.\n      - --model-path\n      - openbmb/MiniCPM5-1B"
        }
      ],
      "evidence": {
        "model": "openbmb/MiniCPM5-1B",
        "readsImages": false,
        "intelligence": null,
        "places": {}
      },
      "useCases": [
        "chat"
      ]
    },
    {
      "id": "nvidia-any/MiniCPM5-1B/openbmb/vllm",
      "hardware": "nvidia-any",
      "model": "MiniCPM5-1B",
      "publisher": "openbmb",
      "server": "vllm",
      "hardwareLabel": "NVIDIA GPU",
      "serverLabel": "vLLM",
      "image": "vllm/vllm-openai:v0.30.0",
      "facts": {
        "context": null,
        "tools": false,
        "reasoning": false
      },
      "files": [
        {
          "name": "README.md",
          "text": "# MiniCPM5-1B - vLLM on NVIDIA GPU\n\nThis recipe serves the openbmb/MiniCPM5-1B model. It uses the vLLM server on NVIDIA GPU hardware. This is an example recipe."
        },
        {
          "name": "model-server-config.yaml",
          "text": "model: openbmb/MiniCPM5-1B\ngpu-memory-utilization: 0.20"
        },
        {
          "name": "compose.yaml",
          "text": "services:\n  model-server:\n    runtime: nvidia\n    shm_size: 4gb"
        }
      ],
      "evidence": {
        "model": "openbmb/MiniCPM5-1B",
        "readsImages": false,
        "intelligence": null,
        "places": {}
      },
      "useCases": [
        "chat"
      ]
    },
    {
      "id": "nvidia-dgxa100/Qwen3.8-Flash-Next-FP8/Qwen/vllm",
      "hardware": "nvidia-dgxa100",
      "model": "Qwen3.8-Flash-Next-FP8",
      "publisher": "Qwen",
      "server": "vllm",
      "hardwareLabel": "DGX A100",
      "serverLabel": "vLLM",
      "image": "vllm/vllm-openai:qwen38-flash-next",
      "facts": {
        "context": 262144,
        "tools": true,
        "reasoning": true
      },
      "files": [
        {
          "name": "README.md",
          "text": "# Qwen3.8-Flash-Next-FP8 - vLLM on DGX A100\n\nThis recipe serves the Qwen/Qwen3.8-Flash-Next-FP8 model. It uses the vLLM server on DGX A100 hardware. The recipe assumes at least 1920 GB of CPU RAM.\n\nSource: https://recipes.vllm.ai/Qwen/Qwen3.8-Flash-Next?hardware=h100&features=tool_calling%2Creasoning%2Cspec_decoding&kv_offload=simple&variant=fp8&frontend=python&advanced=max_batched_8k%2Cmax_num_seqs_256&strategy=single_node_tep"
        },
        {
          "name": "model-server-config.yaml",
          "text": "model: Qwen/Qwen3.8-Flash-Next-FP8\nno-enable-flashinfer-autotune: true\nenable-expert-parallel: true\nmoe-backend: marlin\nenable-auto-tool-choice: true\ntool-call-parser: qwen3_coder\nreasoning-parser: qwen3\nspeculative-config:\n  method: mtp\n  num_speculative_tokens: 3\ndata-parallel-size: 1\ntensor-parallel-size: 8\nmax-num-batched-tokens: 8192\nmax-model-len: 262144\n\ngpu-memory-utilization: 0.90\nenable-chunked-prefill: true\nasync-scheduling: true\nenable-prefix-caching: true\nmax-num-seqs: 128\nkv-transfer-config:\n  kv_connector: \"SimpleCPUOffloadConnector\"\n  kv_role: \"kv_both\"\n  kv_connector_extra_config:\n    cpu_bytes_to_use_per_rank: 240000000000\n    lazy_offload: false"
        },
        {
          "name": "compose.yaml",
          "text": "services:\n  model-server:\n    image: vllm/vllm-openai:qwen38-flash-next\n    runtime: nvidia"
        }
      ],
      "evidence": {
        "model": "Qwen/Qwen3.8-Flash-Next",
        "readsImages": true,
        "intelligence": 28.6,
        "places": {
          "coding": {
            "benchmark": "SWE-bench/SWE-bench_Multilingual",
            "rank": 5,
            "of": 35
          },
          "documents": {
            "benchmark": "Delores-Lin/MDPBench",
            "rank": 6,
            "of": 19
          }
        }
      },
      "useCases": [
        "coding",
        "documents"
      ]
    },
    {
      "id": "nvidia-gb10/Qwen3.6-35B-A3B-NVFP4/nvidia/vllm",
      "hardware": "nvidia-gb10",
      "model": "Qwen3.6-35B-A3B-NVFP4",
      "publisher": "nvidia",
      "server": "vllm",
      "hardwareLabel": "GB10",
      "serverLabel": "vLLM",
      "image": "vllm/vllm-openai:v0.30.0",
      "facts": {
        "context": 262144,
        "tools": true,
        "reasoning": true
      },
      "files": [
        {
          "name": "README.md",
          "text": "# Qwen3.6-35B-A3B-NVFP4 - vLLM on GB10\n\nThis recipe serves the nvidia/Qwen3.6-35B-A3B-NVFP4 model. It uses the vLLM server on GB10 hardware.\n\nSource: https://recipes.vllm.ai/Qwen/Qwen3.6-35B-A3B?hardware=dgx_spark_gb10&features=tool_calling%2Creasoning%2Cspec_decoding&variant=nvfp4&frontend=rust&advanced=max_batched_8k"
        },
        {
          "name": "model-server-config.yaml",
          "text": "model: nvidia/Qwen3.6-35B-A3B-NVFP4\nkv-cache-dtype: fp8\nattention-backend: flashinfer\nmoe-backend: marlin\nload-format: fastsafetensors\nenable-auto-tool-choice: true\ntool-call-parser: qwen3_xml\nreasoning-parser: qwen3\nspeculative-config:\n  method: mtp\n  num_speculative_tokens: 3\n  moe_backend: triton\ndata-parallel-size: 1\ntensor-parallel-size: 1\nmax-num-batched-tokens: 8192\nmax-model-len: 262144\n\ngpu-memory-utilization: 0.90\nenable-chunked-prefill: true\nasync-scheduling: true\nenable-prefix-caching: true\nmax-num-seqs: 16"
        },
        {
          "name": "compose.yaml",
          "text": "services:\n  model-server:\n    runtime: nvidia"
        }
      ],
      "evidence": {
        "model": "Qwen/Qwen3.6-35B-A3B",
        "readsImages": true,
        "intelligence": null,
        "places": {
          "coding": {
            "benchmark": "harborframework/terminal-bench-2.0",
            "rank": 16,
            "of": 44
          },
          "documents": {
            "benchmark": "llamaindex/ParseBench",
            "rank": 29,
            "of": 35
          }
        }
      },
      "useCases": [
        "coding"
      ]
    },
    {
      "id": "nvidia-gb10/Qwen3.8-27B-NVFP4/RadixArk/sglang",
      "hardware": "nvidia-gb10",
      "model": "Qwen3.8-27B-NVFP4",
      "publisher": "RadixArk",
      "server": "sglang",
      "hardwareLabel": "GB10",
      "serverLabel": "SGLang",
      "image": "lmsysorg/sglang:v0.5.21",
      "facts": {
        "context": 262144,
        "tools": true,
        "reasoning": true
      },
      "files": [
        {
          "name": "README.md",
          "text": "# Qwen3.8-27B-NVFP4 - SGLang on GB10\n\nThis recipe serves the RadixArk/Qwen3.8-27B-NVFP4 model. It uses the SGLang server on GB10 hardware.\n\nSource: https://docs.sglang.io/cookbook/autoregressive/Qwen/Qwen3.8-27B#hw=dgx-spark&variant=default&quant=nvfp4-fp4-head&nodes=single&spec=dflash&tier=high-throughput&ssmDtype=bfloat16"
        },
        {
          "name": "model-server-config.yaml",
          "text": "## Avoids bug in v0.5.21 when defining the model in the config.yaml:\n##   Error: --model-path is required. Please provide the path to the model.\n# model-path: RadixArk/Qwen3.8-27B-NVFP4\nkv-cache-dtype: fp8_e4m3\nattention-backend: flashinfer\nreasoning-parser: qwen3\ntool-call-parser: qwen3_coder\nmamba-full-memory-ratio: 5.61\nspeculative-algorithm: DFLASH\nspeculative-draft-model-path: incoai/Qwen3.8-27B-DFlash2\nspeculative-num-draft-tokens: 8\nmamba-radix-cache-strategy: extra_buffer_lazy\nmamba-ssm-dtype: bfloat16\ndata-parallel-size: 1\ntensor-parallel-size: 1\nchunked-prefill-size: 2048\ncontext-length: 262144\n\nmem-fraction-static: 0.85\n## Not yet compatible with PD disaggregation or speculative decoding\n# enable-unified-memory: true\nmax-running-requests: 16"
        },
        {
          "name": "compose.yaml",
          "text": "services:\n  model-server:\n    runtime: nvidia\n    command:\n      ## The --model-path argument must go in model-server-config.yaml. A bug in SGLang v0.5.21 prevents this:\n      ##   Error: --model-path is required. Please provide the path to the model.\n      - --model-path\n      - RadixArk/Qwen3.8-27B-NVFP4"
        }
      ],
      "evidence": {
        "model": "Qwen/Qwen3.8-27B",
        "readsImages": true,
        "intelligence": 20.1,
        "places": {
          "coding": {
            "benchmark": "ScaleAI/SWE-bench_Pro",
            "rank": 12,
            "of": 56
          },
          "documents": {
            "benchmark": "llamaindex/ParseBench",
            "rank": 9,
            "of": 35
          }
        }
      },
      "useCases": [
        "coding",
        "documents"
      ]
    },
    {
      "id": "nvidia-rtx6000/Qwen3.8-Flash-Next-NVFP4/nvidia/sglang",
      "hardware": "nvidia-rtx6000",
      "model": "Qwen3.8-Flash-Next-NVFP4",
      "publisher": "nvidia",
      "server": "sglang",
      "hardwareLabel": "RTX 6000",
      "serverLabel": "SGLang",
      "image": "lmsysorg/sglang:dev-qwen38-next-local",
      "facts": {
        "context": 131072,
        "tools": true,
        "reasoning": true
      },
      "files": [
        {
          "name": "README.md",
          "text": "# Qwen3.8-Flash-Next-NVFP4 - SGLang on RTX 6000\n\nThis recipe serves the nvidia/Qwen3.8-Flash-Next-NVFP4 model. It uses the SGLang server on RTX 6000 hardware.\n\nSource: https://docs.sglang.io/cookbook/autoregressive/Qwen/Qwen3.8-Flash-Next#hw=rtx6000&variant=default&quant=nvfp4-nvda&strategy=low-latency&nodes=single&pleOffload=on"
        },
        {
          "name": "model-server-config.yaml",
          "text": "## Avoids bug in dev-qwen38-next-local when defining the model in the config.yaml:\n##   Error: --model-path is required. Please provide the path to the model.\n# model-path: nvidia/Qwen3.8-Flash-Next-NVFP4\nfp4-gemm-backend: flashinfer_cutlass\nmoe-runner-backend: flashinfer_cutlass\nreasoning-parser: qwen3\ntool-call-parser: auto\nmamba-track-interval: 64\nmax-mamba-cache-size: 48\nmamba-ssm-dtype: bfloat16\nspeculative-algorithm: NEXTN\nspeculative-num-steps: 3\nspeculative-eagle-topk: 1\nspeculative-num-draft-tokens: 4\n## Avoids bug in dev-qwen38-next-local:\n##   ValueError: Unsupported config option 'mamba_radix_cache_strategy' with action 'DeprecatedAliasStoreAction'\n# mamba-radix-cache-strategy: extra_buffer_lazy\npage-size: 64\ndata-parallel-size: 1\ntensor-parallel-size: 1\nchunked-prefill-size: 4096\ncontext-length: 131072\n\nmem-fraction-static: 0.96\n## Avoids bug in dev-qwen38-next-local:\n##   ValueError: Unsupported config option 'ple_offload_embedding' with action 'BooleanOptionalAction'\n# ple-offload-embedding: true\nmax-running-requests: 16\nenable-hierarchical-cache: true\nhicache-io-backend: kernel\nhicache-write-policy: write_back\nhicache-storage-backend: file\nhicache-size: 32"
        },
        {
          "name": "compose.yaml",
          "text": "services:\n  model-server:\n    image: lmsysorg/sglang:dev-qwen38-next-local\n    runtime: nvidia\n    command:\n      ## These arguments must go in model-server-config.yaml. A bug in SGLang dev-qwen38-next-local prevents this:\n      ##   Error: --model-path is required. Please provide the path to the model.\n      - --model-path\n      - nvidia/Qwen3.8-Flash-Next-NVFP4\n      ##   ValueError: Unsupported config option 'mamba_radix_cache_strategy' with action 'DeprecatedAliasStoreAction'\n      - --mamba-radix-cache-strategy\n      - extra_buffer_lazy\n      ##   ValueError: Unsupported config option 'ple_offload_embedding' with action 'BooleanOptionalAction'\n      - --ple-offload-embedding"
        },
        {
          "name": ".env",
          "text": "PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True\nSGLANG_OPT_MAMBA_SKIP_DECODE_LOCK=1"
        }
      ],
      "evidence": {
        "model": "Qwen/Qwen3.8-Flash-Next",
        "readsImages": true,
        "intelligence": 28.6,
        "places": {
          "coding": {
            "benchmark": "SWE-bench/SWE-bench_Multilingual",
            "rank": 5,
            "of": 35
          },
          "documents": {
            "benchmark": "Delores-Lin/MDPBench",
            "rank": 6,
            "of": 19
          }
        }
      },
      "useCases": [
        "coding",
        "documents"
      ]
    }
  ]
};
